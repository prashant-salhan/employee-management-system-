import EmployeeLeave from '../models/employeeLeave.js';

// Employee applies for leave
export const employeeApplyLeave = async (req, res) => {
  try {
    const { employee_id, from_date, to_date, leave_type, reason } = req.body;

    const leave = new EmployeeLeave({
      employee_id,
      from_date,
      to_date,
      leave_type,
      reason,
    });

    await leave.save();
    res.status(201).json(leave);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

// Employee fetches their own leaves
export const employeeGetLeaves = async (req, res) => {
  try {
    const { employee_id } = req.params;
    const leaves = await EmployeeLeave.find({ employee_id }).sort({ created_at: -1 });
    res.json(leaves);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
