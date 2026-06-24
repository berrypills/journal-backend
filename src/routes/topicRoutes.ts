import { Router } from 'express';
import { getTopicsBySubject, createTopic } from '../controllers/topicController';
import { isAuthenticated } from '../middleware/auth';

const router = Router();

router.get('/:subjectId', isAuthenticated, getTopicsBySubject);
router.post('/', isAuthenticated, createTopic);

export default router;