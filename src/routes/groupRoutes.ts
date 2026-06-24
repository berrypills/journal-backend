import { Router } from 'express';
import { getGroupStudents } from '../controllers/groupController';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

router.get('/:groupId/students', isAuthenticated, getGroupStudents);

export default router;