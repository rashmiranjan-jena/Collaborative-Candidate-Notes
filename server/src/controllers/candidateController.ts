import { Request, Response } from 'express';
import Candidate from '../models/Candidate';
import Message from '../models/Message';

export const getCandidates = async (req: Request, res: Response) => {
  const candidates = await Candidate.find();
  res.json(candidates);
};

export const createCandidate = async (req: Request, res: Response) => {
  try {
    const candidate = await Candidate.create(req.body);
    res.status(201).json(candidate);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const getCandidate = async (req: Request, res: Response) => {
  const candidate = await Candidate.findById(req.params.id);
  if (!candidate) return res.status(404).json({ error: 'Candidate not found' });
  res.json(candidate);
};

export const getMessages = async (req: Request, res: Response) => {
  const messages = await Message.find({ candidate: req.params.id }).populate('sender', 'name');
  res.json(messages);
};