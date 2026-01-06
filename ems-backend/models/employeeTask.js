import mongoose from "mongoose";

const employeeTaskSchema = new mongoose.Schema({
  employeeId: {
    type: String,
    required: true,
  },
  taskTitle: {
    type: String,
    required: true,
  },
  taskDescription: {
    type: String,
    required: true,
  },
  dueDate: {
    type: Date,
  },
  status: {
    type: String,
    default: "Pending",
  },
});

export default mongoose.model("EmployeeTask", employeeTaskSchema);
