import express from "express";
import { getConversation, sendMessage } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.post("/", sendMessage);
router.get("/:userId", getConversation);

export default router;
