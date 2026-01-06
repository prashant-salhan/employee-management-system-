import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const app = express();

app.use(cors({
  origin: ["http://192.168.1.9:8080", "http://localhost:8080","http://localhost:8081", "http://172.21.18.164:8081"],
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type, Authorization",
  credentials: true
}));

app.use(express.json());

// Routes
import adminRoutes from './routes/adminRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import departmentRoutes from './routes/departmentRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import leaveRoutes from './routes/leaveRoutes.js';
import salaryRoutes from './routes/salaryRoutes.js';
import getdata from './routes/dashboardRoutes.js';
import activityRoutes from "./routes/activityRoutes.js";
import employeeAuthRoutes from "./routes/employeeAuthRoutes.js";
import employeeLeaveRoutes from './routes/employeeLeaveRoutes.js';
import taskRoutes from "./routes/taskRoutes.js";
import employeetaskRoutes from "./routes/employeeTaskRoutes.js";

app.use("/api/employees", employeeAuthRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/getdata', getdata);
app.use('/api/admins', adminRoutes);
app.use('/api/admin/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/salaries', salaryRoutes);
// app.use('/api/tasks', performanceTaskRoutes);
app.use('/api/employee/leaves', employeeLeaveRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/employee/tasks", employeetaskRoutes); // ✅ employee task routes

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
