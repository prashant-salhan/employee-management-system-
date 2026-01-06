import express from 'express';
import { get_dashboard_data } from '../controllers/dashboardController.js';
import { getRecentActivity } from "../controllers/activityController.js";
const router = express.Router();

router.get('/get_dashboard_data', get_dashboard_data);
router.get("/recent-activity", getRecentActivity);
export default router;
