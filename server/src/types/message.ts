import { Types } from 'mongoose';

export interface Message {
  _id: Types.ObjectId;
  content: string;
  sender: Types.ObjectId;
  candidate: Types.ObjectId;
  tags: string[];
  createdAt: Date;
}