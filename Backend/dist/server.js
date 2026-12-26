"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("./app"));
const db_config_1 = require("./config/db.config");
const env_config_1 = __importDefault(require("./config/env.config"));
const socket_io_1 = require("socket.io");
const socket_1 = __importDefault(require("./socket/socket"));
const port = env_config_1.default.port;
const DB_URI = env_config_1.default.db_uri;
const allowedOrigins = env_config_1.default.allowedOrigins.split(",") ?? [];
const server = http_1.default.createServer(app_1.default);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true,
    },
});
(0, socket_1.default)(io);
const startServer = async () => {
    try {
        await (0, db_config_1.connectDB)(DB_URI);
        server.listen(port, () => {
            console.log(`Server is running at port:${port}`);
        });
    }
    catch (error) {
        console.log("server startup failed", error);
        process.exit(1);
    }
};
startServer();
// connectDB(DB_URI);
// app.listen(port, () => {
//   console.log(`Server is running at port:${port}`);
// });
