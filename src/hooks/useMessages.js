import { useState, useCallback } from 'react';

export const useMessages = () => {
  const [messages, setMessages] = useState([]);

  const addMessage = useCallback(message => {
    setMessages(prev => [
      ...prev,
      {
        ...message,
        id: Date.now() + Math.random(),
        status: 'sending',
        timestamp: new Date().toISOString(),
      },
    ]);
  }, []);

  const deleteMessage = useCallback(id => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  }, []);

  return { messages, addMessage, deleteMessage };
};

// Хук для работы с историей сообщений
