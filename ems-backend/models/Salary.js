import mongoose from "mongoose";

const salarySchema = new mongoose.Schema({
  employee_id: { type: String , ref: "Employee", required: true },
  month: { type: String, required: true },
  basic_salary: { type: Number, required: true },
  deductions: { type: Number, default: 0 },
  bonuses: { type: Number, default: 0 },
  net_salary: { type: Number, required: true },
  payment_status: { type: String, enum: ["Paid", "Unpaid"], default: "Unpaid" },
  created_at: { type: Date, default: Date.now },
});

// Ensure one salary per employee per month
salarySchema.index({ employee_id: 1, month: 1 }, { unique: true });

export default mongoose.model("Salary", salarySchema);
