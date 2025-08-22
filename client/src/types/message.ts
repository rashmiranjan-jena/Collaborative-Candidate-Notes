// src/types/message.ts

export interface Message {
  _id: string;              // database id
  content: string;          // message body
  sender: string;           // userId of the sender
  tags: string[];           // userIds tagged in this message
  createdAt: string;        // ISO date string
  updatedAt?: string;       // optional if your backend sends it
}
