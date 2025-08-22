import { Schema, model } from "mongoose";
import { Notification } from "../types/notification";

const notificationSchema = new Schema<Notification>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: Schema.Types.ObjectId, ref: "Message", required: true },
  candidate: { type: Schema.Types.ObjectId, ref: "Candidate", required: true },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default model<Notification>("Notification", notificationSchema);
