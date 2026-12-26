import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
import { ApiError } from "../utils/apiError.util";
import { hash } from "../utils/bycript.utils";
import { compare } from "bcryptjs";
import { generateJwtToken } from "../utils/jwt.utils";
import Env_Config from "../config/env.config";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, password, email } = req.body;
    if (!name) {
      throw new ApiError("name is required", 400);
    }
    if (!email) {
      throw new ApiError("email is required", 400);
    }
    if (!password) {
      throw new ApiError("password is required", 400);
    }

    const user = new User({ name, email });

    const hashPass = await hash(password);
    user.password = hashPass;

    await user.save();

    res.status(201).json({
      message: "Account is created successfully",
      data: user,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
    console.log(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    if (!email) {
      throw new ApiError("email is required", 400);
    }

    if (!password) {
      throw new ApiError("password is required", 400);
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      throw new ApiError("Invalid credential", 404);
    }

    const isPassWordMatch = await compare(password, user.password);
    if (!isPassWordMatch) {
      throw new ApiError("Invalid credential", 404);
    }

    const access_token = generateJwtToken({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    res.cookie("access_token", access_token, {
      httpOnly: Env_Config.node_env === "development" ? false : true,
      maxAge: Number(Env_Config.cookie_expiry ?? "7") * 24 * 60 * 60 * 1000,
      sameSite: Env_Config.node_env === "development" ? "lax" : "none",
      secure: Env_Config.node_env === "development" ? false : true,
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
  } catch (error) {
    next(error);
  }
};
