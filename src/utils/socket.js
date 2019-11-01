import io from 'socket.io-client';

const ENDPOINT = 'http://localhost:5000';
let socket = null;

export const initSocket = () => {
  socket = io(ENDPOINT);
  return socket;
};

export const getSocket = () => socket;
