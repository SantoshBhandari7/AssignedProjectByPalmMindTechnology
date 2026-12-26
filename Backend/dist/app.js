"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const apiError_util_1 = require("./utils/apiError.util");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/", (req, res, next) => {
    res.status(200).json({
        message: "Server is running",
        success: true,
        status: "success",
        data: null,
    });
});
app.use((req, res, next) => {
    const error = new apiError_util_1.ApiError(`cannot get${req.method} on ${req.path}`, 404);
    error.statusCode = 404;
    error.status = "fails";
    next(error);
});
app.use();
exports.default = app;
