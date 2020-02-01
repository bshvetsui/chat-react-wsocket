import { useState, useCallback } from 'react';
import { v4 as uuid } from 'uuid';

const withDefaults = message => ({
  id: message.id || uuid(),
  timestamp: message.timestamp || new Date().toISOString(),
  status: message.status || 'idle',
  reactions: message.reactions || [],
  attachments: message.attachments || [],
  isOwn: Boolean(message.isOwn),
  author: message.author || 'Вы',
  text: message.text || '',
});

export const useMessages = () => {
  const [messages, setMessages] = useState([]);

  const pushMessage = useCallback(next => {
    setMessages(prev => [...prev, next]);
    return next;
  }, []);

  const addMessage = useCallback(
    message =>
      pushMessage(withDefaults({ ...message, isOwn: true, status: 'sending' })),
    [pushMessage]
  );

  const receiveMessage = useCallback(
    message =>
      pushMessage(
        withDefaults({
          ...message,
          isOwn: message.isOwn ?? false,
          status: message.status || 'delivered',
        })
      ),
    [pushMessage]
  );

  const updateMessage = useCallback((id, patch) => {
    setMessages(prev =>
      prev.map(msg => (msg.id === id ? { ...msg, ...patch } : msg))
    );
  }, []);

  const deleteMessage = useCallback(id => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  }, []);

  const resetMessages = useCallback(() => setMessages([]), []);

  return {
    messages,
    addMessage,
    receiveMessage,
    updateMessage,
    deleteMessage,
    resetMessages,
  };
};

// Хук для работы с историей сообщений
