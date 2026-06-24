import { Router } from 'express';
import { getTeacherSubjects, getTeacherGroups } from '../controllers/teacherController';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

router.get('/subjects/:id', isAuthenticated, getTeacherSubjects);
router.get('/groups/:id', isAuthenticated, getTeacherGroups);

export default router;