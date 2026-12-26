"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChatStats = exports.getMessage = void 0;
const message_model_1 = __importDefault(require("../models/message.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
const getMessage = async (req, res, next) => {
    const messages = await message_model_1.default.find();
    res.status(200).json({
        message: "all message fetched",
        data: message_model_1.default,
        success: true,
        status: "success",
    });
};
exports.getMessage = getMessage;
const getChatStats = async (req, res, next) => {
    const totalUsers = await user_model_1.default.countDocuments();
    const totalMessages = await message_model_1.default.countDocuments();
    res.status(200).json({
        message: "fetched all users and messages",
        data: {
            totalUsers,
            totalMessages,
        },
        success: true,
        status: "success",
    });
};
exports.getChatStats = getChatStats;
