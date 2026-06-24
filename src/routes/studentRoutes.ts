import { Router } from 'express';
import { getStudentJournal } from '../controllers/journalController';
import { isAuthenticated, isStudent } from '../middleware/auth';

const router = Router();

router.get('/journal/:userId', isAuthenticated, isStudent, getStudentJournal);

export default router;