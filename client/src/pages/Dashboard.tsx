import CandidateList from '../components/Dashboard/CandidateList';
import NotificationsCard from '../components/Dashboard/NotificationsCard';

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <CandidateList />
      <NotificationsCard />
    </div>
  );
};

export default Dashboard;