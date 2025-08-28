import express from "express";
import { getMessage, sendMessage } from "../controllers/message.controller.js";
import { authenticate } from "../middlewares/auth.js";
const router = express.Router();

router.post("/send-message", authenticate, sendMessage);
router.get("/get-message/:id", authenticate, getMessage);

export default router;
