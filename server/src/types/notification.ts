import { Types } from 'mongoose';

export interface Notification {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  message: Types.ObjectId;
  candidate: Types.ObjectId;
  read: boolean;
  createdAt: Date;
}