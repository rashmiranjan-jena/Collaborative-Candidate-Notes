import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Candidate Notes App</h1>
      <p className="mb-4">Collaborate on candidate feedback in real-time.</p>
      <div className="flex gap-4">
        <Link to="/login" className="btn">Login</Link>
        <Link to="/signup" className="btn">Sign Up</Link>
      </div>
    </div>
  );
};

export default Home;