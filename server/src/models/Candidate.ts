import { Schema, model } from 'mongoose';
import { Candidate } from '../types/candidate';

const candidateSchema = new Schema<Candidate>({
  name: { type: String, required: true },
  email: { type: String, required: true },
});

export default model<Candidate>('Candidate', candidateSchema);