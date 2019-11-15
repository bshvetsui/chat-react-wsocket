import { useHotkeys as useHotkeysLib } from 'react-hotkeys-hook';

export const useHotkeys = (handlers) => {
  // Ctrl+Enter для отправки
  useHotkeysLib('ctrl+enter', handlers.onSend);

  // Esc для закрытия модалов
  useHotkeysLib('escape', handlers.onClose);
};
