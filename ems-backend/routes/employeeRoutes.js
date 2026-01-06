import express from 'express';
import {createEmployee, getEmployees, getEmployee, updateEmployee, deleteEmployee} from '../controllers/EmployeeController.js';
import { getNewEmployeeId } from '../controllers/getNewEmployeeId.js'; 

const router = express.Router();

router.post('/create', createEmployee);
router.get('/', getEmployees);
router.get("/get_new_id", getNewEmployeeId);

// dynamic routes
router.get('/:id', getEmployee);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);

export default router;
