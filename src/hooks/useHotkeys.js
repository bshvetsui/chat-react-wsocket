import { useHotkeys as useHotkeysLib } from 'react-hotkeys-hook';

export const useHotkeys = (handlers = {}) => {
  useHotkeysLib(
    'ctrl+enter',
    event => handlers.onSend && handlers.onSend(event),
    {
      enableOnFormTags: ['input', 'textarea'],
      enabled: Boolean(handlers.onSend),
    }
  );

  useHotkeysLib(
    'escape',
    event => handlers.onClose && handlers.onClose(event),
    {
      enabled: Boolean(handlers.onClose),
    }
  );

  useHotkeysLib(
    'ctrl+e',
    event => {
      event.preventDefault();
      if (handlers.onToggleEmoji) {
        handlers.onToggleEmoji();
      }
    },
    {
      enableOnFormTags: ['input', 'textarea'],
      enabled: Boolean(handlers.onToggleEmoji),
    }
  );
};
