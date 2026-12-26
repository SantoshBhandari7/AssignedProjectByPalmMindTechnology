import { NextFunction, Request, Response } from "express";
import Message from "../models/message.model";

import User from "../models/user.model";

export const getMessage = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const messages = await Message.find();

  res.status(200).json({
    message: "all message fetched",
    data: Message,
    success: true,
    status: "success",
  });
};

export const getChatStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const totalUsers = await User.countDocuments();
  const totalMessages = await Message.countDocuments();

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
