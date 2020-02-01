import { useState, useEffect } from 'react';
import { getSocket } from '../utils/socket';

export const useConnection = socketInstance => {
  const [connected, setConnected] = useState(
    () => socketInstance?.connected ?? false
  );

  useEffect(() => {
    const socket = socketInstance || getSocket();
    if (!socket) {
      setConnected(false);
      return;
    }

    const handleConnect = () => setConnected(true);
    const handleDisconnect = () => setConnected(false);
    const handleError = () => setConnected(false);

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleError);
    socket.on('reconnect_failed', handleError);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleError);
      socket.off('reconnect_failed', handleError);
    };
  }, [socketInstance]);

  return connected;
};
