import React from 'react';
import styled from 'styled-components';

const Container = styled.div\`
  height: 100vh;
  display: grid;
  grid-template-rows: 60px 1fr 80px;
\`;

const ChatContainer = ({ children }) => {
  return <Container>{children}</Container>;
};

export default ChatContainer;
