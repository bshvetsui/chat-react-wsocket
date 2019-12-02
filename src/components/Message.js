import React from 'react';
import styled from 'styled-components';

const MessageBubble = styled.div\`
  padding: 12px 12px;
  border-radius: 20px;
  background: \${props => props.theme.colors.secondary};
\`;

const Message = ({ text }) => {
  return <MessageBubble>{text}</MessageBubble>;
};

export default Message;

// TODO: добавить поддержку реакций
