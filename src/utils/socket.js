import io from 'socket.io-client';
import { RECONNECT_ATTEMPTS } from '../config';

const ENDPOINT =
  process.env.REACT_APP_SOCKET_ENDPOINT || 'http://localhost:5000';

let socket = null;

export const initSocket = (options = {}) => {
  if (socket) {
    return socket;
  }

  const {
    endpoint = ENDPOINT,
    autoConnect = true,
    reconnectionAttempts = RECONNECT_ATTEMPTS,
    transports = ['websocket'],
  } = options;

  try {
    socket = io(endpoint, {
      autoConnect,
      transports,
      reconnectionAttempts,
      reconnectionDelay: 1000,
      timeout: 5000,
    });
  } catch (error) {
    console.error('Не удалось инициализировать сокет:', error);
    socket = null;
  }

  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// WebSocket подключение
