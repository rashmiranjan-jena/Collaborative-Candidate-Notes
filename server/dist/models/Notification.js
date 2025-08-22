"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const notificationSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    message: { type: mongoose_1.Schema.Types.ObjectId, ref: "Message", required: true },
    candidate: { type: mongoose_1.Schema.Types.ObjectId, ref: "Candidate", required: true },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});
exports.default = (0, mongoose_1.model)("Notification", notificationSchema);
