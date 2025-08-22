"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.login = exports.signup = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = __importDefault(require("../models/User"));
const jwt_1 = require("../utils/jwt");
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const user = await User_1.default.create({ name, email, password });
        const token = (0, jwt_1.signToken)(user._id);
        res.status(201).json({ user: { _id: user._id, name, email }, token });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.signup = signup;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User_1.default.findOne({ email });
        if (!user || !(await bcryptjs_1.default.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = (0, jwt_1.signToken)(user._id);
        res.json({ user: { _id: user._id, name: user.name, email }, token });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.login = login;
const getMe = async (req, res) => {
    res.json(req.user);
};
exports.getMe = getMe;
