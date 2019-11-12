import { useState, useEffect } from 'react';

export const useTyping = (socket) => {
  const [typingUsers, setTypingUsers] = useState([]);

  useEffect(() => {
    if (!socket) return;

    socket.on('user-typing', (user) => {
      setTypingUsers(prev => {
        if (!prev.includes(user)) {
          return [...prev, user];
        }
        return prev;
      });
    });

    socket.on('user-stopped-typing', (user) => {
      setTypingUsers(prev => prev.filter(u => u !== user));
    });

    return () => {
      socket.off('user-typing');
      socket.off('user-stopped-typing');
    };
  }, [socket]);

  return typingUsers;
};
