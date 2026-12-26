"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getById = exports.getAllUser = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const apiError_util_1 = require("../utils/apiError.util");
const getAllUser = async (req, res, next) => {
    try {
        const users = await user_model_1.default.find().select("-password");
        res.status(200).json({
            message: "All user fetched",
            data: users,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllUser = getAllUser;
const getById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await user_model_1.default.findById(id);
        if (!user) {
            throw new apiError_util_1.ApiError("user is not found ", 404);
        }
        res.status(200).json({
            message: "user fetch successfully",
            data: user,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getById = getById;
const updateUser = async (req, res, next) => {
    try {
        const { name, email } = req.body;
        const user = await user_model_1.default.findByIdAndUpdate(req.user._id, { name }, { new: true });
        res.status(200).json({
            message: "user updated",
            data: user,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await user_model_1.default.findByIdAndDelete(id);
        if (!user) {
            throw new apiError_util_1.ApiError("user not found", 404);
        }
        res.status(200).json({
            message: "user deleted successfully",
            data: null,
            success: true,
            status: "success",
        });
    }
    catch (error) { }
};
exports.deleteUser = deleteUser;
