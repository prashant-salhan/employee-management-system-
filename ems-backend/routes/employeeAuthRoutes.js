import express from "express";
import { loginEmployee , empDashboard } from "../controllers/employeeAuthController.js";

const router = express.Router();

router.post("/login", loginEmployee);
router.post("/dashboard", empDashboard);

export default router;
