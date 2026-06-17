import express from "express";
import { createRequest, getRequests, updateRequestStatus } from "../controllers/requestController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/").get(getRequests).post(createRequest);
router.patch("/:id/status", updateRequestStatus);

export default router;
