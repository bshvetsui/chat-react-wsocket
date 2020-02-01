import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';
import ScrollToBottom from 'react-scroll-to-bottom';
import Header from './components/Header';
import InputArea from './components/InputArea';
import TypingIndicator from './components/TypingIndicator';
import AnimatedMessage from './components/AnimatedMessage';
import ErrorBoundary from './components/ErrorBoundary';
import { APP_NAME, DEFAULT_THEME } from './config';
import { theme as baseTheme } from './theme';
import { useMessages } from './hooks/useMessages';
import { useTyping } from './hooks/useTyping';
import { useConnection } from './hooks/useConnection';
import { initSocket, disconnectSocket } from './utils/socket';
import { SOCKET_EVENTS } from './utils/events';
import { playNotification } from './utils/sounds';
import { validateMessage } from './utils/validation';
import { MAX_MESSAGE_LENGTH } from './utils/constants';
import './App.css';

const darkTheme = {
  ...baseTheme,
  colors: {
    ...baseTheme.colors,
    background: '#0b141a',
    surface: '#17212b',
    surfaceMuted: '#1f2a33',
    secondary: '#23323e',
    text: '#edf0f5',
    textLight: 'rgba(255,255,255,0.7)',
  },
};

const GlobalStyle = createGlobalStyle`
  body {
    background: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    transition: background 0.3s ease, color 0.3s ease;
  }
`;

const Layout = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(
    135deg,
    rgba(0, 132, 255, 0.2),
    rgba(255, 255, 255, 0)
  );
`;

const ChatContainer = styled.div`
  width: 100%;
  max-width: 960px;
  height: 92vh;
  background: ${props => props.theme.colors.surface};
  border-radius: 28px;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const MessagesWrapper = styled(ScrollToBottom)`
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  overflow-x: hidden;
  background: ${props => props.theme.colors.surfaceMuted};
  scroll-behavior: smooth;
`;

const EmptyState = styled.div`
  height: 100%;
  border: 2px dashed rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.textLight || 'rgba(0,0,0,0.3)'};
  gap: 12px;
  font-size: 15px;
`;

const EmptyTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
`;

const TypingWrapper = styled.div`
  min-height: 32px;
  padding: 0 24px 12px;
`;

const Subline = styled.span`
  font-size: 13px;
  opacity: 0.8;
`;

const createUsername = () => `Гость #${Math.floor(100 + Math.random() * 900)}`;

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME;
  }

  const stored = window.localStorage.getItem('chat-theme');
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }

  const prefersDark =
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : DEFAULT_THEME;
};

const subtitles = (messagesCount, connected) => {
  const base = `${messagesCount} сообщений`;
  return connected ? `${base} • онлайн` : `${base} • оффлайн`;
};

const getRandomReply = text => {
  const replies = [
    'Понял тебя 👌',
    'Звучит интересно, расскажи больше!',
    'Дай пару секунд, проверю…',
    'Отличная мысль 💡',
    'Так и запишем ✅',
  ];

  if (text) {
    replies.unshift(`Эхо: ${text}`);
  }

  return replies[Math.floor(Math.random() * replies.length)];
};

function App() {
  const [themeMode, setThemeMode] = useState(() => getInitialTheme());
  const [currentUser] = useState(() => createUsername());
  const [socket, setSocket] = useState(null);
  const { messages, addMessage, receiveMessage, updateMessage } = useMessages();
  const typingUsers = useTyping(socket);
  const connected = useConnection(socket);

  const activeTheme = useMemo(
    () => (themeMode === 'dark' ? darkTheme : baseTheme),
    [themeMode]
  );

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('chat-theme', themeMode);
    }
  }, [themeMode]);

  useEffect(() => {
    const instance = initSocket();
    setSocket(instance);

    return () => {
      disconnectSocket();
    };
  }, []);

  useEffect(() => {
    document.title = `${APP_NAME} — ${connected ? 'онлайн' : 'оффлайн'}`;
  }, [connected]);

  useEffect(() => {
    const instance = socket;
    if (!instance) {
      return undefined;
    }

    const handleIncoming = (payload = {}) => {
      const incomingAuthor = payload.author || payload.user || 'Собеседник';
      const normalized = {
        ...payload,
        author: incomingAuthor,
        isOwn: incomingAuthor === currentUser,
        status: 'delivered',
      };

      receiveMessage(normalized);

      if (incomingAuthor !== currentUser) {
        playNotification();
      }
    };

    const handleHistory = (history = []) => history.forEach(handleIncoming);

    instance.on(SOCKET_EVENTS.MESSAGE, handleIncoming);
    instance.on('history', handleHistory);

    return () => {
      instance.off(SOCKET_EVENTS.MESSAGE, handleIncoming);
      instance.off('history', handleHistory);
    };
  }, [socket, receiveMessage, currentUser]);

  useEffect(() => {
    if (messages.length > 0) return;

    receiveMessage({
      text: 'Добро пожаловать! Отправь сообщение и начни разговор.',
      author: 'Эхо-бот',
      isOwn: false,
      status: 'delivered',
    });
  }, [receiveMessage, messages.length]);

  const handleThemeToggle = useCallback(() => {
    setThemeMode(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleTyping = useCallback(
    isTyping => {
      if (!socket) return;
      socket.emit(isTyping ? 'typing:start' : 'typing:stop', {
        user: currentUser,
      });
    },
    [socket, currentUser]
  );

  const scheduleFallbackReply = useCallback(
    text => {
      setTimeout(() => {
        receiveMessage({
          text: getRandomReply(text),
          author: 'Эхо-бот',
          isOwn: false,
          status: 'delivered',
        });
      }, 1000 + Math.random() * 1200);
    },
    [receiveMessage]
  );

  const handleSend = useCallback(
    ({ text, attachments = [] }) => {
      const trimmed = text?.trim() ?? '';
      const hasContent = validateMessage(trimmed) || attachments.length > 0;

      if (!hasContent) {
        return false;
      }

      const draft = addMessage({
        text: trimmed,
        attachments,
        author: currentUser,
      });

      if (!socket || !socket.connected) {
        setTimeout(() => updateMessage(draft.id, { status: 'delivered' }), 400);
        scheduleFallbackReply(trimmed);
        return true;
      }

      socket.emit(
        SOCKET_EVENTS.MESSAGE,
        {
          id: draft.id,
          text: trimmed,
          attachments,
          author: currentUser,
        },
        response => {
          if (response?.ok) {
            updateMessage(draft.id, { status: 'delivered' });
          } else {
            updateMessage(draft.id, { status: 'failed' });
          }
        }
      );

      return true;
    },
    [addMessage, currentUser, socket, updateMessage, scheduleFallbackReply]
  );

  const handleReact = useCallback(
    (messageId, emoji) => {
      const target = messages.find(msg => msg.id === messageId);
      if (!target) return;

      const currentReactions = target.reactions || [];
      const existing = currentReactions.find(
        reaction => reaction.emoji === emoji
      );
      let nextReactions;

      if (existing) {
        if (existing.reacted) {
          const updatedCount = Math.max(0, (existing.count || 1) - 1);
          nextReactions =
            updatedCount === 0
              ? currentReactions.filter(reaction => reaction.emoji !== emoji)
              : currentReactions.map(reaction =>
                  reaction.emoji === emoji
                    ? { ...reaction, count: updatedCount, reacted: false }
                    : reaction
                );
        } else {
          nextReactions = currentReactions.map(reaction =>
            reaction.emoji === emoji
              ? { ...reaction, count: (reaction.count || 0) + 1, reacted: true }
              : reaction
          );
        }
      } else {
        nextReactions = [
          ...currentReactions,
          { emoji, count: 1, reacted: true },
        ];
      }

      updateMessage(messageId, { reactions: nextReactions });

      if (socket) {
        socket.emit('reaction', { messageId, emoji });
      }
    },
    [messages, updateMessage, socket]
  );

  const inputPlaceholder = connected
    ? 'Напишите сообщение'
    : 'Сервер оффлайн — можно отправить сообщение и получить ответ от бота';

  return (
    <ThemeProvider theme={activeTheme}>
      <GlobalStyle />
      <ErrorBoundary>
        <Layout>
          <ChatContainer>
            <Header
              title={APP_NAME}
              subtitle={
                <Subline>{subtitles(messages.length, connected)}</Subline>
              }
              status={connected ? 'online' : 'offline'}
              onToggleTheme={handleThemeToggle}
              themeMode={themeMode}
            />

            <MessagesWrapper>
              {messages.length === 0 ? (
                <EmptyState>
                  <EmptyTitle>Пока никого</EmptyTitle>
                  <p>Отправьте первое сообщение, чтобы запустить чат.</p>
                </EmptyState>
              ) : (
                messages.map(message => (
                  <AnimatedMessage
                    key={message.id}
                    message={message}
                    onReact={handleReact}
                    currentUser={currentUser}
                  />
                ))
              )}
            </MessagesWrapper>

            <TypingWrapper>
              <TypingIndicator
                users={typingUsers.filter(user => user !== currentUser)}
              />
            </TypingWrapper>

            <InputArea
              onSend={handleSend}
              onTyping={handleTyping}
              disabled={false}
              placeholder={inputPlaceholder}
              maxLength={MAX_MESSAGE_LENGTH}
            />
          </ChatContainer>
        </Layout>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
