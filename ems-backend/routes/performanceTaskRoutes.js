import express from 'express';
import { createTask, updateTaskStatus, getTasksForEmployee } from '../controllers/performanceTaskController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.post('/', createTask);
router.put('/:id/status', updateTaskStatus);
router.get('/employee/:id', getTasksForEmployee);

export default router;
