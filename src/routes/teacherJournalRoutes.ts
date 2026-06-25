import { Router } from 'express';
import { getTeacherJournal, updateGrade, createGrade } from '../controllers/teacherJournalController';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

router.get('/:subjectId/:groupId', isAuthenticated, getTeacherJournal);
router.put('/:subjectId/:groupId', isAuthenticated, updateGrade);
router.post('/:subjectId/:groupId', isAuthenticated, createGrade);

export default router;