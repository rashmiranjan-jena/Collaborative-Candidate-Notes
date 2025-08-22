"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const messageSchema = new mongoose_1.Schema({
    content: { type: String, required: true },
    sender: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    candidate: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Candidate', required: true },
    tags: [{ type: String }],
    createdAt: { type: Date, default: Date.now },
});
exports.default = (0, mongoose_1.model)('Message', messageSchema);
