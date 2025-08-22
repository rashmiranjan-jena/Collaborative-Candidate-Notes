"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleMessage = handleMessage;
const Message_1 = __importDefault(require("../models/Message"));
const Notification_1 = __importDefault(require("../models/Notification"));
const User_1 = __importDefault(require("../models/User"));
async function handleMessage(message, room) {
    const candidateId = room.split(':')[1];
    const savedMessage = await Message_1.default.create({
        content: message.content,
        sender: message.sender,
        candidate: candidateId,
        tags: message.tags,
    });
    for (const tag of message.tags) {
        const user = await User_1.default.findOne({ name: tag });
        if (user) {
            await Notification_1.default.create({
                user: user._id,
                message: savedMessage._id,
                candidate: candidateId,
            });
        }
    }
    return savedMessage;
}
