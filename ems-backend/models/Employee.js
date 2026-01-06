import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  employee_id: { type: String, required: true, unique: true },
  first_name: String,
  last_name: String,
  email: { type: String, required: true, unique: true },
  phone: String,
  department_id: { type: mongoose.Schema.Types.ObjectId, ref: "Department" },
 department_name: { type: String },
  designation: String,
  date_of_joining: Date,
  salary: Number,
  address: String,
  city: String,
  state: String,
  pincode: String,
  date_of_birth: Date,
  status: { type: String, enum: ["active", "inactive"], default: "active" },
  profile_image: String,

  // Password field
  password: String,

  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

// ❗ Correct export (named export only)
export const Employee = mongoose.model("Employee", employeeSchema);
