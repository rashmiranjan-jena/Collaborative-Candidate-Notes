import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
}

const Toast = ({ message }: ToastProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-blue-600 text-white p-4 rounded shadow">
      {message}
    </div>
  );
};

export default Toast;