// src/types/candidate.ts

export interface Candidate {
  _id: string;     // backend-generated id
  name: string;
  email: string;
  // optional fields depending on your API
  phone?: string;
  status?: string; // e.g., "applied" | "interview" | "hired" | "rejected"
  notes?: string;
}
