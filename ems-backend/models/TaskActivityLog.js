import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  // task_id: { type: mongoose.Schema.Types.ObjectId, ref: 'PerformanceTask'},
  task_id: String,
  employee_id: String,
  old_status: String,
  new_status: String,
  remarks: String,
  updated_at: { type: Date, default: Date.now }
});

export default mongoose.model('TaskActivityLog', logSchema);
