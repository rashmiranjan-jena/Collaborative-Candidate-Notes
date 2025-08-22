import { Schema, model } from 'mongoose';
import { Message } from '../types/message';

const messageSchema = new Schema<Message>({
  content: { type: String, required: true },
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  candidate: { type: Schema.Types.ObjectId, ref: 'Candidate', required: true },
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

export default model<Message>('Message', messageSchema);