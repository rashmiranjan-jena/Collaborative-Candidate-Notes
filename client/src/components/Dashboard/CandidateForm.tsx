import { useState } from 'react';
import api from '../../services/api';
import type { Candidate } from "../../types/candidate";
import Button from '../common/Button';
import Input from '../common/Input';

interface CandidateFormProps {
  onCreate: (candidate: Candidate) => void;
}

const CandidateForm = ({ onCreate }: CandidateFormProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/candidates', { name, email });
      onCreate(res.data);
      setName('');
      setEmail('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create candidate');
    }
  };

  return (
    <div className="mb-4">
      <h3 className="text-lg font-semibold">Add Candidate</h3>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Candidate Name"
        />
        <Input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Candidate Email"
        />
        <Button type="submit">Add</Button>
      </form>
    </div>
  );
};

export default CandidateForm;
