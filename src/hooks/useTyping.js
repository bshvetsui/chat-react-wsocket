import { useState, useEffect } from 'react';

const START_EVENTS = ['user-typing', 'typing:start'];
const STOP_EVENTS = ['user-stopped-typing', 'typing:stop'];

export const useTyping = socket => {
  const [typingUsers, setTypingUsers] = useState([]);

  useEffect(() => {
    if (!socket) {
      setTypingUsers([]);
      return;
    }

    const handleStart = payload => {
      const user = typeof payload === 'string' ? payload : payload?.user;
      if (!user) return;

      setTypingUsers(prev => (prev.includes(user) ? prev : [...prev, user]));
    };

    const handleStop = payload => {
      const user = typeof payload === 'string' ? payload : payload?.user;
      if (!user) return;

      setTypingUsers(prev => prev.filter(name => name !== user));
    };

    START_EVENTS.forEach(event => socket.on(event, handleStart));
    STOP_EVENTS.forEach(event => socket.on(event, handleStop));

    return () => {
      START_EVENTS.forEach(event => socket.off(event, handleStart));
      STOP_EVENTS.forEach(event => socket.off(event, handleStop));
    };
  }, [socket]);

  return typingUsers;
};
