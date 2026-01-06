import mongoose from 'mongoose';

const leaveSchema = new mongoose.Schema({
  employee_id: { type: String , ref: 'Employee', required: true },
  from_date: Date,
  to_date: Date,
  leave_type: { type: String, enum: ['Sick','Casual','Paid'] },
  reason: String,
  status: { type: String, enum: ['Pending','Approved','Rejected'], default: 'Pending' },
  created_at: { type: Date, default: Date.now }
},
{
  collection: "employeeleaves"   // 👈 IMPORTANT
});
export default mongoose.model('Leave', leaveSchema);
