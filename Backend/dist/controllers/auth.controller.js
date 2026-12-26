"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const apiError_util_1 = require("../utils/apiError.util");
const bycript_utils_1 = require("../utils/bycript.utils");
const bcryptjs_1 = require("bcryptjs");
const jwt_utils_1 = require("../utils/jwt.utils");
const env_config_1 = __importDefault(require("../config/env.config"));
const register = async (req, res, next) => {
    try {
        const { name, password, email } = req.body;
        if (!name) {
            throw new apiError_util_1.ApiError("name is required", 400);
        }
        if (!email) {
            throw new apiError_util_1.ApiError("email is required", 400);
        }
        if (!password) {
            throw new apiError_util_1.ApiError("password is required", 400);
        }
        const user = new user_model_1.default({ name, email });
        const hashPass = await (0, bycript_utils_1.hash)(password);
        user.password = hashPass;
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
            throw new apiError_util_1.ApiError("email is required", 400);
        }
        if (!password) {
            throw new apiError_util_1.ApiError("password is required", 400);
        }
        const user = await user_model_1.default.findOne({ email }).select("+password");
        if (!user) {
            throw new apiError_util_1.ApiError("Invalid credential", 404);
        }
        const isPassWordMatch = await (0, bcryptjs_1.compare)(password, user.password);
        if (!isPassWordMatch) {
            throw new apiError_util_1.ApiError("Invalid credential", 404);
        }
        const access_token = (0, jwt_utils_1.generateJwtToken)({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        });
        res.cookie("access_token", access_token, {
            httpOnly: env_config_1.default.node_env === "development" ? false : true,
            maxAge: Number(env_config_1.default.cookie_expiry ?? "7") * 24 * 60 * 60 * 1000,
            sameSite: env_config_1.default.node_env === "development" ? "lax" : "none",
            secure: env_config_1.default.node_env === "development" ? false : true,
        });
        res.status(201).json({
            message: "Login Successfully",
            data: {
                data: user,
                access_token,
            },
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
