import {Employee} from '../models/Employee.js';

export const getNewEmployeeId = async (req, res) => {
  const totalEmployees = await Employee.countDocuments();
  res.json({ count: totalEmployees });
};
