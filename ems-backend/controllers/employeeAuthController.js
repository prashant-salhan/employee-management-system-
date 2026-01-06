import { Employee } from "../models/Employee.js";
import jwt from "jsonwebtoken";
import TaskActivityLog from "../models/TaskActivityLog.js";

export const loginEmployee = async (req, res) => {
    try {
        const { email, password } = req.body;

        const emp = await Employee.findOne({ email });
        if (!emp) return res.status(400).json({ message: "Invalid email or password" });

        if (emp.password !== password) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: emp._id, role: "employee" },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Employee login successful",
            token,
            employee: emp
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const empDashboard = async (req, res) => {
    let id = req.body.imp_id;
    let tasks = await TaskActivityLog.find({ employee_id: id });

    
    res.json({ message: "Employee dashboard access successful", tasks });
};