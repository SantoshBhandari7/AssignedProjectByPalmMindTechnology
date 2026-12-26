import http from "http";
import app from "./app";
import { connectDB } from "./config/db.config";
import Env_Config from "./config/env.config";
import { Server } from "socket.io";
import initializeSocket from "./socket/socket";

const port = Env_Config.port;

const DB_URI = Env_Config.db_uri;
const allowedOrigins = Env_Config.allowedOrigins.split(",") ?? [];

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

initializeSocket(io);
const startServer = async () => {
  try {
    await connectDB(DB_URI);
    server.listen(port, () => {
      console.log(`Server is running at port:${port}`);
    });
  } catch (error) {
    console.log("server startup failed", error);
    process.exit(1);
  }
};

startServer();

// connectDB(DB_URI);

// app.listen(port, () => {
//   console.log(`Server is running at port:${port}`);
// });
