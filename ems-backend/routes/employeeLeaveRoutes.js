import express from 'express';
import { employeeApplyLeave, employeeGetLeaves } from '../controllers/employeeLeaveContoller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Apply leave
router.post('/', protect, employeeApplyLeave);

// Get leave history for a specific employee
router.get('/:employee_id', protect, employeeGetLeaves);

export default router;
