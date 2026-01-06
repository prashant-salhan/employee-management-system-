import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  employee_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  task_title: String,
  task_description: String,
  assigned_by: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  assigned_date: Date,
  due_date: Date,
  priority: { type: String, enum: ['Low','Medium','High'], default: 'Medium' },
  task_status: { type: String, enum: ['Pending','In Progress','Completed'], default: 'Pending' },
  remarks: String,
  email_notification: { type: Boolean, default: true },
  notified_at: Date,
  updated_at: Date
});

export default mongoose.model('PerformanceTask', taskSchema);
