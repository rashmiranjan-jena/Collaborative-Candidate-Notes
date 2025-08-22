"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Notification_1 = __importDefault(require("../models/Notification"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Get all notifications for the authenticated user
router.get('/', auth_1.auth, async (req, res) => {
    try {
        const notifications = await Notification_1.default.find({ user: req.user._id })
            .populate('message', 'content')
            .populate('candidate', 'name')
            .sort({ createdAt: -1 });
        res.json(notifications);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Mark a notification as read
router.patch('/:id/read', auth_1.auth, async (req, res) => {
    try {
        const notification = await Notification_1.default.findOne({ _id: req.params.id, user: req.user._id });
        if (!notification) {
            return res.status(404).json({ error: 'Notification not found' });
        }
        notification.read = true;
        await notification.save();
        res.json(notification);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.default = router;
