import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useWebSocket } from '../../hooks/useWebSocket';
import api from '../../services/api';
import type { Candidate } from '../../types/candidate';
import type {Message}  from '../../types/message';
import { getUserId } from '../../utils/auth';
import { sanitizeInput } from '../../utils/sanitize';
import MessageInput from './MessageInput';
import  Toast from '../common/Toast';
import ErrorBoundary from '../common/ErrorBoundary';

const NotesView = () => {
  const { id } = useParams<{ id: string }>();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [showToast, setShowToast] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages: wsMessages, sendMessage } = useWebSocket(`candidate:${id}`);

  useEffect(() => {
    api.get(`/candidates/${id}`).then(res => setCandidate(res.data));
    api.get(`/candidates/${id}/messages`).then(res => setMessages(res.data));
  }, [id]);

  useEffect(() => {
    setMessages(prev => [...prev, ...wsMessages]);
    const latestMessage = wsMessages[wsMessages.length - 1];
    if (latestMessage && latestMessage.tags.includes(getUserId() || '')) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [wsMessages]);

  return (
    <div className="p-4">
      {candidate && <h2 className="text-xl font-bold">{candidate.name} Notes</h2>}
      <div className="h-96 overflow-y-auto border p-2">
        {messages.map(msg => (
          <div
            key={msg._id}
            className={`p-2 ${msg.tags.includes(getUserId() || '') ? 'bg-yellow-100' : ''}`}
            dangerouslySetInnerHTML={{ __html: sanitizeInput(msg.content) }}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>
      <ErrorBoundary fallback={<div>Error in message input. Please refresh.</div>}>
        <MessageInput onSend={sendMessage} />
      </ErrorBoundary>
      {showToast && <Toast message="You were tagged in a message!" />}
    </div>
  );
};

export default NotesView;