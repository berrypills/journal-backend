import { Router } from 'express';
import { getLabsBySubject, getLabSubmissions, updateSubmission } from '../controllers/labController';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

router.get('/subject/:subjectId', isAuthenticated, getLabsBySubject);
router.get('/:labId/submissions', isAuthenticated, getLabSubmissions);
router.put('/submission/:id', isAuthenticated, updateSubmission);

export default router;