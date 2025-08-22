"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMessages = exports.getCandidate = exports.createCandidate = exports.getCandidates = void 0;
const Candidate_1 = __importDefault(require("../models/Candidate"));
const Message_1 = __importDefault(require("../models/Message"));
const getCandidates = async (req, res) => {
    const candidates = await Candidate_1.default.find();
    res.json(candidates);
};
exports.getCandidates = getCandidates;
const createCandidate = async (req, res) => {
    try {
        const candidate = await Candidate_1.default.create(req.body);
        res.status(201).json(candidate);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.createCandidate = createCandidate;
const getCandidate = async (req, res) => {
    const candidate = await Candidate_1.default.findById(req.params.id);
    if (!candidate)
        return res.status(404).json({ error: 'Candidate not found' });
    res.json(candidate);
};
exports.getCandidate = getCandidate;
const getMessages = async (req, res) => {
    const messages = await Message_1.default.find({ candidate: req.params.id }).populate('sender', 'name');
    res.json(messages);
};
exports.getMessages = getMessages;
