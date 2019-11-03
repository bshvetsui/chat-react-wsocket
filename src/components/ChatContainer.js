import React from 'react';
import styled from 'styled-components';

const Container = styled.div\`
  height: 100vh;
\`;

const ChatContainer = ({ children }) => {
  return <Container>{children}</Container>;
};

export default ChatContainer;
