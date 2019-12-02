import React from 'react';
import styled from 'styled-components';
import Message from './Message';

const List = styled.div\`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 8px 0;
\`;

const MessageList = ({ messages, currentUser }) => {
  return (
    <List>
      {messages.map(msg => (
        <Message
          key={msg.id}
          text={msg.text}
          user={msg.user}
          isSent={msg.user === currentUser}
          timestamp={msg.timestamp}
        />
      ))}
    </List>
  );
};

export default MessageList;
