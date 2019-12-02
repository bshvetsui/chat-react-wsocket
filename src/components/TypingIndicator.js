import React from 'react';
import styled from 'styled-components';

const Container = styled.div\`
  padding: 10px;
  color: \${props => props.theme.colors.textLight};
  font-size: 12px;
\`;

const TypingIndicator = ({ users }) => {
  if (!users || users.length === 0) return null;

  const text = users.length === 1
    ? \`\${users[0]} печатает...\`
    : \`\${users.join(', ')} печатают...\`;

  return <Container>{text}</Container>;
};

export default TypingIndicator;

// Индикатор набора текста
