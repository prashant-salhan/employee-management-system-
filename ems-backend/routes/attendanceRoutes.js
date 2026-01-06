import express from "express";
import {
  markAttendance,
  getAttendanceByEmployee,
  getAttendanceByDate,
  getAllAttendance
} from "../controllers/attendanceController.js";

const router = express.Router();

// Unprotected routes (as you requested)
router.post("/", markAttendance);
router.get("/", getAllAttendance);
router.get("/date/:date", getAttendanceByDate);
router.get("/employee/:id", getAttendanceByEmployee);

export default router;
