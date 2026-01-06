import express from "express";
import { getRecentActivity } from "../controllers/activityController.js";

const router = express.Router();

router.get("/recent_activity", getRecentActivity);

export default router;
