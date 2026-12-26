import express from "express";
import { getChatStats, getMessage } from "../controllers/chat.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = express.Router();

router.get("/messages", authenticate(), getMessage);

router.get("/stats", authenticate(), getChatStats);

export default router;
