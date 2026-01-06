import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  employee_id: { type: String, required: true },   // employee ID (string)
  title: { type: String, required: true },
  deadline: { type: String, required: true },      // stored as YYYY-MM-DD
  status: { type: String, enum: ["Pending", "Completed"], default: "Pending" },
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model("tasks", taskSchema);