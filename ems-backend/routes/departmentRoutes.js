import express from 'express';
import { createDepartment, getDepartments , deleteDepartment  } from '../controllers/departmentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/create',  createDepartment);  // changed from '/' → '/create'
router.get('/', getDepartments);
router.delete('/:id', deleteDepartment);   // <— ADD THIS

export default router;
