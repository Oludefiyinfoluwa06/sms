import express from 'express';
import {
  createStudentProfile,
  getStudentProfile,
  updateStudentProfile,
} from '../controllers/studentController.js';

const router = express.Router();

router.post('/create', createStudentProfile);

router.get('/:id', getStudentProfile);

router.put('/:id', updateStudentProfile);

export default router;
