import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useWebSocket } from '../../hooks/useWebSocket';
import type { Notification } from '../../types/notification';
import { getUserId } from '../../utils/auth';

const NotificationsCard = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const { messages } = useWebSocket('notifications');

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/notifications');
        setNotifications(res.data);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch notifications');
      }
    };
    fetchNotifications();
  }, []);

  useEffect(() => {
    const newNotifications = messages.filter(msg => msg.tags.includes(getUserId() || ''));
    if (newNotifications.length > 0) {
      setNotifications(prev => [...newNotifications, ...prev]);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  }, [messages]);

  const handleNotificationClick = (notification: Notification) => {
    const candidateId = typeof notification.candidate === 'string' ? notification.candidate : notification.candidate._id;
    navigate(`/candidates/${candidateId}/notes`);
  };

  return (
    <div className="w-full p-6 border rounded-lg bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {notifications.length === 0 && <p className="text-gray-500">No notifications</p>}
      {notifications.map(notification => (
        <div
          key={notification._id}
          className="p-2 border-b cursor-pointer hover:bg-gray-100"
          onClick={() => handleNotificationClick(notification)}
        >
          <p className="text-sm">
            Tagged in{' '}
            <span className="font-semibold">
              {typeof notification.candidate === 'string'
                ? 'Candidate'
                : notification.candidate.name}
            </span>
            :{' '}
            {typeof notification.message === 'string'
              ? 'Message'
              : notification.message.content.slice(0, 50)}
            ...
          </p>
        </div>
      ))}
      {showToast && (
        // Fallback if Toast.tsx is missing
        <div className="fixed bottom-4 right-4 bg-blue-600 text-white p-4 rounded shadow">
          New notification received!
        </div>
      )}
      {/* Uncomment if using Toast.tsx */}
      {/* {showToast && <Toast message="New notification received!" />} */}
    </div>
  );
};

export default NotificationsCard;