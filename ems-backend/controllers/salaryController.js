import Salary from "../models/Salary.js";

// Create a new salary
export const createSalary = async (req, res) => {
  try {
    const { employee_id, month, basic_salary, deductions, bonuses } = req.body;
    const net_salary = (parseFloat(basic_salary) || 0) - (parseFloat(deductions) || 0) + (parseFloat(bonuses) || 0);

    const salary = new Salary({
      employee_id,
      month,
      basic_salary,
      deductions,
      bonuses,
      net_salary,
      payment_status: "Unpaid",
    });

    await salary.save();
    res.status(201).json(salary);
  } catch (err) {
    if (err.code === 11000) {
      res.status(400).json({ message: "Salary for this employee and month already exists." });
    } else {
      res.status(500).json({ message: err.message });
    }
  }
};

// Get all salaries
export const getSalaries = async (req, res) => {
  try {
    const list = await Salary.find();// list is already an array
    res.json(list); // ✅ make sure you are sending the array, not wrapped in another object
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
