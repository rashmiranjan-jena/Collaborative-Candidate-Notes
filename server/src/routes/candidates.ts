import { Router } from 'express';
import { getCandidates, createCandidate, getCandidate, getMessages } from '../controllers/candidateController';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', auth, getCandidates);
router.post('/', auth, createCandidate);
router.get('/:id', auth, getCandidate);
router.get('/:id/messages', auth, getMessages);

export default router;