import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import type { Candidate } from "../../types/candidate";
import  Button  from '../common/Button';
import CandidateForm from './CandidateForm';

const CandidateList = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  useEffect(() => {
    api.get('/candidates').then(res => setCandidates(res.data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Candidates</h2>
      <CandidateForm onCreate={(candidate: Candidate) => setCandidates([...candidates, candidate])} />
      <table className="w-full mt-4 border">
        <thead>
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map(candidate => (
            <tr key={candidate._id} className="border-t">
              <td className="p-2">{candidate.name}</td>
              <td className="p-2">{candidate.email}</td>
              <td className="p-2">
                <Link to={`/candidates/${candidate._id}/notes`}>
                  <Button>View Notes</Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateList;