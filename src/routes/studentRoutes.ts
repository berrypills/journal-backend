import { Router } from 'express';
import { getStudentJournal } from '../controllers/journalController';
import { getStudentSubjects, getStudentLabs, getStudentDashboard } from '../controllers/studentController';
import { isAuthenticated, isStudent } from '../middleware/auth';

const router = Router();

router.get('/journal/:userId', isAuthenticated, isStudent, getStudentJournal);
router.get('/subjects/:userId', isAuthenticated, isStudent, getStudentSubjects);
router.get('/labs/:userId', isAuthenticated, isStudent, getStudentLabs);
router.get('/dashboard/:userId', isAuthenticated, isStudent, getStudentDashboard);

export default router;