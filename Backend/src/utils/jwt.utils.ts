import { IJwtDecodedData, IPayload } from "../@types/global.types";
import jwt from "jsonwebtoken";
import Env_Config from "../config/env.config";

export const generateJwtToken = (payload: IPayload) => {
  try {
    return jwt.sign(payload, Env_Config.jwt_secrete, {
      expiresIn: (Env_Config.jwt_expires_in as any) ?? "7d",
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const verifyJwtToken = (token: string): IJwtDecodedData => {
  return jwt.verify(token, Env_Config.jwt_secrete) as IJwtDecodedData;
};
