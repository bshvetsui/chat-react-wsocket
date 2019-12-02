import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div\`
  padding: 18px 20px;
\`;

const Input = styled.input\`
  width: 100%;
  padding: 10px;
\`;

const InputArea = ({ onSend }) => {
  const [message, setMessage] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && message.trim()) {
      onSend(message);
      setMessage('');
    }
  };

  return (
    <Container>
      <Input value={message} onChange={e => setMessage(e.target.value)}
        onKeyPress={handleKeyPress} />
      <button onClick={() => {
        if (message.trim()) {
          onSend(message);
          setMessage('');
        }
      }}>Send</button>
    </Container>
  );
};

export default InputArea;
