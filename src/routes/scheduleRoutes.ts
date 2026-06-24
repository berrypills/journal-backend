import { Router } from 'express';
import { getStudentSchedule, getTeacherSchedule } from '../controllers/scheduleController';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

router.get('/student/:id', isAuthenticated, getStudentSchedule);
router.get('/teacher/:id', isAuthenticated, getTeacherSchedule);

export default router;