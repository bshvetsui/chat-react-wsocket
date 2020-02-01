import React, { useCallback, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import EmojiPicker from './EmojiPicker';
import { useHotkeys } from '../hooks/useHotkeys';
import {
  MAX_UPLOAD_SIZE,
  SUPPORTED_FILE_TYPES,
  TYPING_TIMEOUT,
} from '../utils/constants';

const Container = styled.div`
  position: relative;
  padding: 20px 24px 24px;
  background: ${props => props.theme.colors.surface};
  border-top: 1px solid rgba(0, 0, 0, 0.08);
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 72px;
  border: none;
  background: ${props => props.theme.colors.surfaceMuted};
  color: ${props => props.theme.colors.text};
  padding: 14px 16px;
  border-radius: 16px;
  resize: none;
  font-size: 15px;
  line-height: 1.5;
  transition: box-shadow 0.2s ease;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(0, 132, 255, 0.28);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ::placeholder {
    color: rgba(0, 0, 0, 0.4);
  }
`;

const Actions = styled.div`
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const IconButton = styled.button`
  border: none;
  background: ${props => props.theme.colors.surfaceMuted};
  color: ${props => props.theme.colors.text};
  border-radius: 12px;
  padding: 8px 12px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${props => props.theme.colors.secondary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SendButton = styled.button`
  margin-left: auto;
  min-width: 120px;
  border: none;
  border-radius: 16px;
  padding: 12px 18px;
  background: ${props => props.theme.colors.primary};
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.1s ease;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:not(:disabled):active {
    transform: translateY(1px);
  }
`;

const Counter = styled.span`
  font-size: 12px;
  opacity: 0.7;
`;

const AttachmentInput = styled.input`
  display: none;
`;

const AttachmentList = styled.div`
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const AttachmentChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 12px;
  background: ${props => props.theme.colors.surfaceMuted};
  border: 1px dashed rgba(0, 0, 0, 0.08);
  font-size: 12px;
`;

const RemoveAttachment = styled.button`
  border: none;
  background: transparent;
  color: ${props => props.theme.colors.text};
  cursor: pointer;
  font-size: 14px;
`;

const ErrorText = styled.div`
  margin-top: 8px;
  font-size: 12px;
  color: ${props => props.theme.colors.danger || '#ff4d4f'};
`;

const EmojiPortal = styled.div`
  position: absolute;
  right: 32px;
  bottom: 120px;
  z-index: 10;
`;

const formatBytes = bytes => {
  if (!bytes) return '';
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} КБ`;
  return `${bytes} Б`;
};

const InputArea = ({
  onSend,
  onTyping,
  disabled,
  maxLength = 2000,
  placeholder = 'Напишите сообщение',
}) => {
  const [value, setValue] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [error, setError] = useState('');
  const [attachments, setAttachments] = useState([]);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const typingTimer = useRef(null);

  const remaining = maxLength - value.length;
  const canSend =
    (value.trim().length > 0 || attachments.length > 0) && !disabled;

  const emitTyping = useCallback(
    isTyping => {
      if (!onTyping) return;
      onTyping(isTyping);
    },
    [onTyping]
  );

  const scheduleStopTyping = useCallback(() => {
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => emitTyping(false), TYPING_TIMEOUT);
  }, [emitTyping]);

  const handleChange = event => {
    const text = event.target.value;
    if (text.length > maxLength) return;

    setValue(text);
    emitTyping(true);
    scheduleStopTyping();
  };

  const handleKeyDown = event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'e') {
      event.preventDefault();
      setShowEmoji(prev => !prev);
    }
  };

  const normalizedAttachments = useMemo(
    () =>
      attachments.map(file => ({
        id: file.id,
        name: file.name,
        size: file.size,
        type: file.type,
        preview: file.preview,
        file: file.file,
      })),
    [attachments]
  );

  const resetInput = useCallback(() => {
    setValue('');
    setAttachments(prev => {
      prev.forEach(file => {
        if (file.preview) {
          URL.revokeObjectURL(file.preview);
        }
      });
      return [];
    });
    emitTyping(false);
  }, [emitTyping]);

  const handleSend = useCallback(() => {
    if (!canSend) return;

    const result = onSend?.({
      text: value,
      attachments: normalizedAttachments,
    });

    if (result !== false) {
      resetInput();
    }
  }, [canSend, onSend, value, normalizedAttachments, resetInput]);

  const handleEmojiSelect = emoji => {
    const native = emoji?.native;
    if (!native) return;

    setValue(prev => `${prev}${native}`);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const handleToggleEmoji = useCallback(() => setShowEmoji(prev => !prev), []);

  const handleAttachClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleRemoveAttachment = id => {
    setAttachments(prev => {
      const target = prev.find(file => file.id === id);
      if (target?.preview) {
        URL.revokeObjectURL(target.preview);
      }
      return prev.filter(file => file.id !== id);
    });
  };

  const handleFileChange = event => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';

    if (!files.length) return;

    const next = [];
    let localError = '';

    files.forEach(file => {
      if (file.size > MAX_UPLOAD_SIZE) {
        localError = `Файл ${file.name} слишком большой. Лимит ${formatBytes(
          MAX_UPLOAD_SIZE
        )}.`;
        return;
      }

      if (!SUPPORTED_FILE_TYPES.includes(file.type)) {
        localError = `Тип файла ${file.type ||
          'неизвестен'} не поддерживается.`;
        return;
      }

      next.push({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        name: file.name,
        size: file.size,
        type: file.type,
        file,
        preview: file.type.startsWith('image/')
          ? URL.createObjectURL(file)
          : null,
      });
    });

    setError(localError);

    if (next.length) {
      setAttachments(prev => [...prev, ...next]);
    }
  };

  useHotkeys({
    onSend: handleSend,
    onClose: () => setShowEmoji(false),
    onToggleEmoji: handleToggleEmoji,
  });

  return (
    <Container>
      <Textarea
        ref={textareaRef}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />

      <Actions>
        <IconButton
          type="button"
          onClick={handleAttachClick}
          disabled={disabled}
          aria-label="Прикрепить файл"
        >
          <span role="img" aria-label="clip">
            📎
          </span>
        </IconButton>
        <IconButton
          type="button"
          onClick={handleToggleEmoji}
          disabled={disabled}
          aria-label="Открыть эмодзи"
        >
          <span role="img" aria-label="smile">
            😊
          </span>
        </IconButton>
        <Counter>{remaining}</Counter>
        <SendButton type="button" onClick={handleSend} disabled={!canSend}>
          Отправить
        </SendButton>
      </Actions>

      {attachments.length > 0 && (
        <AttachmentList>
          {attachments.map(file => (
            <AttachmentChip key={file.id}>
              <span>{file.name}</span>
              <span>{formatBytes(file.size)}</span>
              <RemoveAttachment
                type="button"
                onClick={() => handleRemoveAttachment(file.id)}
              >
                ✕
              </RemoveAttachment>
            </AttachmentChip>
          ))}
        </AttachmentList>
      )}

      {error && <ErrorText>{error}</ErrorText>}

      {showEmoji && !disabled && (
        <EmojiPortal>
          <EmojiPicker onSelect={handleEmojiSelect} />
        </EmojiPortal>
      )}

      <AttachmentInput
        ref={fileInputRef}
        type="file"
        multiple
        accept={SUPPORTED_FILE_TYPES.join(',')}
        onChange={handleFileChange}
      />
    </Container>
  );
};

export default InputArea;
