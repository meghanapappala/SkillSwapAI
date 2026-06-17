import express from "express";
import { rateUser, searchUsers, updateProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", searchUsers);
router.patch("/profile", protect, updateProfile);
router.patch("/:id/rating", protect, rateUser);

export default router;
