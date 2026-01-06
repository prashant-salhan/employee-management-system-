import {Employee} from '../models/Employee.js';
import { createActivity } from "./activityController.js";

// Function to generate next employee ID
async function generateEmployeeId() {
  const lastEmployee = await Employee.findOne().sort({ employee_id: -1 });

  if (!lastEmployee || !lastEmployee.employee_id) {
    return "EMP0001";
  }

  const lastIdNum = parseInt(lastEmployee.employee_id.replace("EMP", ""));
  const nextId = String(lastIdNum + 1).padStart(4, "0");

  return `EMP${nextId}`;
}



// CREATE EMPLOYEE
export const createEmployee = async (req, res) => {
  try {
    // Auto-generate unique employee ID
    const newEmpId = await generateEmployeeId();

    const employeeData = {
      ...req.body,
      employee_id: newEmpId
    };

    const emp = new Employee(employeeData);
    await emp.save();

    // Create notification activity
    createActivity(`New employee added: ${emp.first_name} (${newEmpId})`, "employee");

    res.status(201).json(emp);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// GET ALL EMPLOYEES
export const getEmployees = async (req, res) => {
  try {
    const emps = await Employee.find().populate('department_id');
    res.json(emps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET SINGLE EMPLOYEE
export const getEmployee = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id).populate('department_id');
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// UPDATE EMPLOYEE
export const updateEmployee = async (req, res) => {
  try {
    const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });

    createActivity(`Employee updated: ${emp.first_name}`, "employee");

    res.json(emp);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// DELETE EMPLOYEE
export const deleteEmployee = async (req, res) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);

    createActivity(`Employee deleted: ${emp?.first_name}`, "employee");

    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
