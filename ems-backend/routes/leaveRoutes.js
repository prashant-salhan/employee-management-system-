import express from 'express';
import { applyLeave, getLeaves, approveLeave, rejectLeave } from '../controllers/leaveController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Employee applies for leave
router.post('/',  applyLeave);

// Admin fetches all leaves
router.get('/', getLeaves);

// Admin approves a leave
router.post('/:id/approve',  approveLeave);

// Admin rejects a leave
router.post('/:id/reject',  rejectLeave);

export default router;
