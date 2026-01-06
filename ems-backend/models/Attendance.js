import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
  employee_id: { type: String, required: true },
  employee_name: { type: String, required: true },
  checkIn: { type: String, default: "-" },
  checkOut: { type: String, default: "-" },
  status: { type: String, enum: ["Present", "Late", "Absent"], required: true },
  date: { type: String, required: true },
});

export default mongoose.model("Attendance", attendanceSchema);
