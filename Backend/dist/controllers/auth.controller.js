"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const register = async (req, res, next) => {
    try {
        const { name, password, email } = req.body;
        if (!name) {
            throw new Error("Name is required");
        }
        if (!email) {
            throw new Error("email is required");
        }
        if (!password) {
            throw new Error("password is required");
        }
        const user = new user_model_1.default({ name, email });
        await user.save();
        res.status(201).json({
            message: "Account is created successfully",
            data: user,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
        console.log(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email) {
            throw new Error("email is required");
        }
        if (!password) {
            throw new Error("password is required");
        }
        const user = await user_model_1.default.findOne({ email }).select("+password");
        if (!user) {
            throw new Error("Invalid credential");
        }
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
