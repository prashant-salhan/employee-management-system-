import express from "express";
import { createSalary, getSalaries } from "../controllers/salaryController.js";
import { protect } from "../middleware/auth.js"; // your auth middleware

const router = express.Router();

// Create salary
router.post("/",  createSalary);

// Get all salaries
router.get("/",  getSalaries);

export default router;
