import mongoose from 'mongoose';

const employeeLeaveSchema = new mongoose.Schema({
  employee_id: { type: String, ref: 'Employee', required: true },
  from_date: { type: Date, required: true },
  to_date: { type: Date, required: true },
  leave_type: { type: String, enum: ['Sick', 'Casual', 'Paid'], required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model('EmployeeLeave', employeeLeaveSchema);
