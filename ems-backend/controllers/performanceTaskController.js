import PerformanceTask from '../models/PerformanceTask.js';
import TaskActivityLog from '../models/TaskActivityLog.js';

export const createTask = async (req, res) => {
  try {

    const t = new TaskActivityLog({
      task_id: req.body.task_id,
      employee_id: req.body.employee_id,
      old_status: req.body.old_status,   // optional
      new_status: req.body.new_status,   // optional
      remarks: req.body.remarks          // optional
    });

    await t.save();
    res.status(201).json(t);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status, remarks, updated_by } = req.body;
    const task = await PerformanceTask.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    const old = task.task_status;
    task.task_status = status || task.task_status;
    task.remarks = remarks || task.remarks;
    task.updated_at = new Date();
    await task.save();

    const log = new TaskActivityLog({
      task_id: task._id,
      employee_id: task.employee_id,
      old_status: old,
      new_status: task.task_status,
      remarks
    });
    await log.save();

    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getTasksForEmployee = async (req, res) => {
  try {
    const tasks = await PerformanceTask.find({ employee_id: req.params.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
