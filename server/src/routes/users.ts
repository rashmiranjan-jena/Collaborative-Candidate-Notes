import { Router } from 'express';
import User from '../models/User';
import { auth } from '../middleware/auth';

const router = Router();

router.get('/', auth, async (req, res) => {
  try {
    const users = await User.find({}, '_id name').lean();
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;