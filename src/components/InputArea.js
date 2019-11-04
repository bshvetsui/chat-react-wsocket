import React, { useState } from 'react';
import styled from 'styled-components';

const Container = styled.div\`
  padding: 15px 20px;
\`;

const Input = styled.input\`
  width: 100%;
  padding: 10px;
\`;

const InputArea = () => {
  const [message, setMessage] = useState('');
  return (
    <Container>
      <Input value={message} onChange={e => setMessage(e.target.value)} />
    </Container>
  );
};

export default InputArea;
