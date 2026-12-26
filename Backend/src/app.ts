import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import { ApiError } from "./utils/apiError.util";
import { errorHandler } from "./middleware/errorHandler.middleware";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import chatRoutes from "./routes/chat.routes";
import Env_Config from "./config/env.config";

const app = express();

const allowedOrigins = Env_Config.allowedOrigins.split(",") ?? [];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({
    message: "Server is running",
    success: true,
    status: "success",
    data: null,
  });
});
app.use("/api/v1/chat", chatRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);

app.use((req, res, next) => {
  const error: any = new ApiError(
    `cannot get${req.method} on ${req.path}`,
    404,
  );
  error.statusCode = 404;
  error.status = "fails";
  next(error);
});

app.use(errorHandler);

export default app;
