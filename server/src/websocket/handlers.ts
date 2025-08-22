import Message from '../models/Message';
import Notification from '../models/Notification';
import User from '../models/User';
import { Message as MessageType } from '../types/message';

export async function handleMessage(message: { content: string; tags: string[]; sender: string }, room: string): Promise<MessageType> {
  const candidateId = room.split(':')[1];
  const savedMessage = await Message.create({
    content: message.content,
    sender: message.sender,
    candidate: candidateId,
    tags: message.tags,
  });

  for (const tag of message.tags) {
    const user = await User.findOne({ name: tag });
    if (user) {
      await Notification.create({
        user: user._id,
        message: savedMessage._id,
        candidate: candidateId,
      });
    }
  }

  return savedMessage;
}