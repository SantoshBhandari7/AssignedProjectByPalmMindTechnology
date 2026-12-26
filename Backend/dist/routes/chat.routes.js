"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const chat_controller_1 = require("../controllers/chat.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.get("/messages", (0, auth_middleware_1.authenticate)(), chat_controller_1.getMessage);
router.get("/stats", (0, auth_middleware_1.authenticate)(), chat_controller_1.getChatStats);
exports.default = router;
