import express from "express";
import { getTasksByEmployee, updateTaskStatusByEmp } from "../controllers/employeetaskController.js";

const router = express.Router();

// Employee routes
router.get("/:empId", getTasksByEmployee);   // GET tasks by employee
router.put("/status/:empId", updateTaskStatusByEmp); // Update task status by task ID

export default router;
