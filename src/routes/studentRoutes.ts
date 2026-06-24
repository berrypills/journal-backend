import { Router } from 'express';
import { getStudentJournal } from '../controllers/journalController';
import { getStudentSubjects } from '../controllers/studentController';
import { isAuthenticated, isStudent } from '../middleware/auth';

const router = Router();

router.get('/journal/:userId', isAuthenticated, isStudent, getStudentJournal);
router.get('/subjects/:userId', isAuthenticated, isStudent, getStudentSubjects);

export default router;