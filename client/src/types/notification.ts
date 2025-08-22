
import type { Candidate } from './candidate';

export interface Notification {
  _id: string;
  candidate: Candidate | string; // API may return candidate object or just id
  message: {
    _id: string;
    content: string;
    createdAt: string;
  };
  read: boolean;
  createdAt: string;
}
