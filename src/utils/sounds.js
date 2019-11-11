export const NOTIFICATION_SOUND = '/sounds/notification.mp3';

export const playNotification = () => {
  const audio = new Audio(NOTIFICATION_SOUND);
  audio.play().catch(err => console.error('Sound play failed:', err));
};
