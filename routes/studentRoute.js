import express from 'express';
import {
  createStudentProfile,
  getStudentProfile,
  updateStudentProfile,
} from '../controllers/studentController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/create', createStudentProfile);

router.get('/:id', getStudentProfile);

router.put('/:id', updateStudentProfile);

export default router;
