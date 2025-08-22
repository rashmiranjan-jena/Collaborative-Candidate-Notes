import { Router } from 'express';
import Notification from '../models/Notification';
import { auth } from '../middleware/auth';
import { Request, Response } from 'express';
import { Notification as NotificationType } from '../types/notification';

interface AuthRequest extends Request {
  user?: any;
}

const router = Router();

router.get('/', auth, async (req: AuthRequest, res: Response) => {
  try {
    console.log("req.user._id:", req.user?._id, typeof req.user?._id);
    
    const notifications = await Notification.find({ user: req.user._id })
      .populate('message', 'content')
      .populate('candidate', 'name')
      .sort({ createdAt: -1 });
      
    console.log('Notifications fetched:', notifications);
    res.json(notifications);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/:id/read', auth, async (req: AuthRequest, res: Response) => {
  try {
    const notification = await Notification.findOne({ _id: req.params.id, user: req.user._id });
    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }
    notification.read = true;
    await notification.save();
    res.json(notification as NotificationType);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;