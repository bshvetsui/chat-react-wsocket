import React from 'react';
import styled from 'styled-components';
import Header from './Header';
import MessagesArea from './MessagesArea';
import InputArea from './InputArea';

const Container = styled.div\`
  display: grid;
  grid-template-rows: 64px 1fr 90px;
  height: 100vh;
  max-height: 100vh;
  overflow: auto;
\`;

const ChatContainer = ({ title, messages, onSend }) => {
  return (
    <Container>
      <Header title={title} />
      <MessagesArea>{messages}</MessagesArea>
      <InputArea onSend={onSend} />
    </Container>
  );
};

export default ChatContainer;
