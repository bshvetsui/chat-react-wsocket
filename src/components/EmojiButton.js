import React from 'react';
import styled from 'styled-components';

const Button = styled.button\`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer; outline: none;
  padding: 10px;
  transition: all 0.2s;

  &:hover {
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
\`;

const EmojiButton = ({ onClick }) => {
  return <Button onClick={onClick}>😊</Button>;
};

export default EmojiButton;
