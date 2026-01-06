import Attendance from "../models/Attendance.js";

// ----------------------------
// MARK ATTENDANCE
// ----------------------------
export const markAttendance = async (req, res) => {
  try {
    const { employee_id, employee_name, checkIn, checkOut, status, date } = req.body;

    if (!employee_id || !employee_name || !status || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Prevent duplicate attendance for the same employee & date
    const alreadyExists = await Attendance.findOne({
      employee_id,
      date,
    });

    if (alreadyExists) {
      return res.status(400).json({ message: "Attendance already marked for today" });
    }

    const att = new Attendance({
      employee_id,
      employee_name,
      checkIn,
      checkOut,
      status,
      date,
    });

    await att.save();
    res.status(201).json(att);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ----------------------------
// GET ATTENDANCE BY EMPLOYEE
// ----------------------------
export const getAttendanceByEmployee = async (req, res) => {
  try {
    const records = await Attendance.find({ employee_id: req.params.id });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ----------------------------
// GET ATTENDANCE BY DATE
// ----------------------------
export const getAttendanceByDate = async (req, res) => {
  try {
    const { date } = req.params;

    const records = await Attendance.find({ date });

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ----------------------------
// GET ALL ATTENDANCE
// ----------------------------
export const getAllAttendance = async (req, res) => {
  try {
    const records = await Attendance.find().sort({ date: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
