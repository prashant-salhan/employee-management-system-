import Admin from '../models/Admin.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {Employee }from '../models/Employee.js';
import Department from '../models/Department.js';
import Attendance from '../models/Attendance.js';
import Leave from '../models/Leave.js';
import RecentActivity from '../models/RecentActivity.js';



export const get_dashboard_data = async (req, res) => {
  try {

    const totalEmployees = await Employee.countDocuments();
    const totalDepartments = await Department.countDocuments();

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    const presentToday = await Attendance.countDocuments({
      date: { $gte: startOfDay, $lte: endOfDay },
      status: "Present"
    });
    // Count employees on leave today
    const onLeave = await Leave.countDocuments({
      from_date: { $lte: endOfDay },
      to_date: { $gte: startOfDay },
      status: "Approved"
    });

    const recentActivities = await RecentActivity.find()


    // const totalDepartments = await Department.countDocuments();
    let data = ({
      totalEmployees,
      totalDepartments,
      presentToday,
      onLeave,
      recentActivities
    });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};