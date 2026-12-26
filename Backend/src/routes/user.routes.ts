import express from "express";
import {
  deleteUser,
  getAllUser,
  getById,
  updateUser,
} from "../controllers/user.controller";
import { authenticate } from "../middleware/auth.middleware";
import { Role } from "../@types/enum.types";

const router = express.Router();

router.get("/", authenticate([Role.ADMIN]), getAllUser);

router.get("/:id", authenticate([Role.ADMIN]), getById);

router.put("/:id", authenticate(), updateUser);

router.delete("/:id", authenticate([Role.ADMIN]), deleteUser);

export default router;
