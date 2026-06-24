import { Router } from 'express';
import { getTeacherJournal } from '../controllers/teacherJournalController';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

router.get('/:subjectId/:groupId', isAuthenticated, getTeacherJournal);

export default router;