import express from 'express'
import {getStaffs, createStaff, updateStaff, deleteStaff } from '../controller/staffController.js'
const router = express.Router();

router.get('/staffs', getStaffs);
router.post('/create-staff', createStaff);
router.put('/update-staff', updateStaff);
router.delete('/delete-staff', deleteStaff);



export default router;
