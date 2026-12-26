"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const apiError_util_1 = require("../utils/apiError.util");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_config_1 = __importDefault(require("../config/env.config"));
const user_model_1 = __importDefault(require("../models/user.model"));
const message_model_1 = __importDefault(require("../models/message.model"));
const initializeSocket = (io) => {
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token;
            if (!token) {
                throw new apiError_util_1.ApiError("Authentication required", 401);
            }
            const decoded = jsonwebtoken_1.default.verify(token, env_config_1.default.jwt_secrete);
            const user = await user_model_1.default.findById(decoded._id);
            if (!user) {
                throw new apiError_util_1.ApiError("User not found", 404);
            }
            socket.data.user = user;
            next();
        }
        catch (error) {
            next(new Error("Invalid token"));
        }
    });
    io.on("connection", async (socket) => {
        const user = socket.data.user;
        socket.broadcast.emit("user:join", {
            message: `${user.name} joined the chat`,
        });
        try {
            const messages = await message_model_1.default.find()
                .populate("sender", "name")
                .sort({ createdAt: 1 })
                .lean();
            socket.emit("chat:history", messages);
        }
        catch (error) {
            socket.emit("chat:error", {
                Message: "Could not load chat history",
            });
        }
        socket.on("chat:message", async (message) => {
            try {
                if (typeof message !== "string" || !message.trim()) {
                    return;
                }
                const newMessage = await message_model_1.default.create({
                    sender: user._id,
                    message: message.trim(),
                });
                const savedMessage = await newMessage.populate("sender", "name");
                io.emit("chat:message", savedMessage);
            }
            catch (error) {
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
exports.default = initializeSocket;
