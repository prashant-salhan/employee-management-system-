import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  department_name: { type: String, required: true },
  manager_name: { type: String, required: true },
  description: String,
  status: { type: String, enum: ["active", "inactive"], default: "active" },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

export default mongoose.model("Department", departmentSchema);
