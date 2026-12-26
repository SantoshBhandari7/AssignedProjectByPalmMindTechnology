import mongoose from "mongoose";
import { Role } from "../@types/enum.types";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "email must be unique"],
    },

    password: {
      type: String,
      required: [true, "password is required"],
    },
    role: {
      type: String,
      // enum: ["ADMIN", "USER"],
      enum: Object.values(Role),
      default: "USER",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("user", userSchema);
export default User;
