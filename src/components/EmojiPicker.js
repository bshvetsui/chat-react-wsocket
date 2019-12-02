import React from 'react';
import { Picker } from 'emoji-mart';
import 'emoji-mart/css/emoji-mart.css';

const EmojiPicker = ({ onSelect }) => {
  return (
    <div style={{ position: 'absolute', bottom: '80px' }}>
      <Picker set="apple" onSelect={onSelect} />
    </div>
  );
};

export default EmojiPicker;

