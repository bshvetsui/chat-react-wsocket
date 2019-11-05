import React from 'react';
import { Picker } from 'emoji-mart';
import 'emoji-mart/css/emoji-mart.css';

const EmojiPicker = ({ onSelect }) => {
  return <Picker onSelect={onSelect} />;
};

export default EmojiPicker;
