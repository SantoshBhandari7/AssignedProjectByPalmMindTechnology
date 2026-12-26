import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
import { ApiError } from "../utils/apiError.util";

export const getAllUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      message: "All user fetched",
      data: users,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

export const getById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      throw new ApiError("user is not found ", 404);
    }

    res.status(200).json({
      message: "user fetch successfully",
      data: user,
      status: "success",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true },
    );

    res.status(200).json({
      message: "user updated",
      data: user,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      throw new ApiError("user not found", 404);
    }
    res.status(200).json({
      message: "user deleted successfully",
      data: null,
      success: true,
      status: "success",
    });
  } catch (error) {}
};
