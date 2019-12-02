import React from 'react';
import styled from 'styled-components';
import ScrollToBottom from 'react-scroll-to-bottom';

const Container = styled.div\`
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 20px;
  background: ${props => props.theme.colors.chatBg};
\`;

const MessagesArea = ({ children }) => {
  return (
    <ScrollToBottom className="messages-container">
      <Container>{children}</Container>
    </ScrollToBottom>
  );
};

export default MessagesArea;
