import React from 'react';
import styled from 'styled-components';
import { Picker } from 'emoji-mart';
import 'emoji-mart/css/emoji-mart.css';

const Container = styled.div`
  position: relative;
  background: ${props => props.theme.colors.surface || '#fff'};
  border-radius: 16px;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.25);
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.04);
`;

const EmojiPicker = ({ onSelect, setName = 'apple' }) => (
  <Container>
    <Picker
      set={setName}
      onSelect={onSelect}
      showPreview={false}
      title="Эмодзи"
    />
  </Container>
);

export default EmojiPicker;
