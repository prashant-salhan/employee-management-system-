import express from "express";
import {
  createTask,
  getTasks,
//   getEmployeeTasks,
//   updateTaskStatus,
} from "../controllers/taskController.js";

const router = express.Router();

// ADMIN ROUTES
router.post("/create", createTask);
router.get("/", getTasks);

// // EMPLOYEE ROUTES
// router.get("/:empId", getEmployeeTasks);
// router.put("/status/:id", updateTaskStatus);

export default router;
