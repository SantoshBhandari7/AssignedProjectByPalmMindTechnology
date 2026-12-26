import { Server } from "socket.io";
import { ApiError } from "../utils/apiError.util";
import jwt from "jsonwebtoken";
import Env_Config from "../config/env.config";
import { Role } from "../@types/enum.types";
import User from "../models/user.model";
import Message from "../models/message.model";

const initializeSocket = (io: Server) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        throw new ApiError("Authentication required", 401);
      }

      const decoded = jwt.verify(token, Env_Config.jwt_secrete!) as {
        _id: string;
        name: string;
        email: string;
        role: Role;
      };

      const user = await User.findById(decoded._id);
      if (!user) {
        throw new ApiError("User not found", 404);
      }

      socket.data.user = user;
      next();
    } catch (error) {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", async (socket) => {
    const user = socket.data.user;

    socket.broadcast.emit("user:join", {
      message: `${user.name} joined the chat`,
    });

    try {
      const messages = await Message.find()
        .populate("sender", "name")
        .sort({ createdAt: 1 })
        .lean();

      socket.emit("chat:history", messages);
    } catch (error) {
      socket.emit("chat:error", {
        Message: "Could not load chat history",
      });
    }

    socket.on("chat:message", async (message: string) => {
      try {
        if (typeof message !== "string" || !message.trim()) {
          return;
        }

        const newMessage = await Message.create({
          sender: user._id,
          message: message.trim(),
        });

        const savedMessage = await newMessage.populate("sender", "name");

        io.emit("chat:message", savedMessage);
      } catch (error) {
        socket.emit("chat:error", {
          message: "Message could not be sent",
        });
      }
    });
    socket.on("disconnect", () => {
      console.log(`${user.name} disconnected`);

      socket.broadcast.emit("user:leave", {
        message: `${user.name} left the chat`,
      });
    });
  });
};

export default initializeSocket;
