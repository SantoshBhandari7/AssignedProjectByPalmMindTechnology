"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const apiError_util_1 = require("./utils/apiError.util");
const errorHandler_middleware_1 = require("./middleware/errorHandler.middleware");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const chat_routes_1 = __importDefault(require("./routes/chat.routes"));
const env_config_1 = __importDefault(require("./config/env.config"));
const app = (0, express_1.default)();
const allowedOrigins = env_config_1.default.allowedOrigins.split(",") ?? [];
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    credentials: true,
}));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.get("/", (req, res, next) => {
    res.status(200).json({
        message: "Server is running",
        success: true,
        status: "success",
        data: null,
    });
});
app.use("/api/v1/chat", chat_routes_1.default);
app.use("/api/v1/auth", auth_routes_1.default);
app.use("/api/v1/users", user_routes_1.default);
app.use((req, res, next) => {
    const error = new apiError_util_1.ApiError(`cannot get${req.method} on ${req.path}`, 404);
    error.statusCode = 404;
    error.status = "fails";
    next(error);
});
app.use(errorHandler_middleware_1.errorHandler);
exports.default = app;
