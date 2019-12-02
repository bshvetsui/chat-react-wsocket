import React from 'react';
import styled from 'styled-components';

const Status = styled.div\`
  position: fixed;
  z-index: 999;
  top: 12px;
  right: 24px;
  padding: 6px 12px;
  border-radius: 14px;
  font-size: 11px;
  background: \${props => props.connected ? '#00b341' : '#ff3b30'};
  color: white;
\`;

const ConnectionStatus = ({ connected }) => {
  return (
    <Status connected={connected}>
      {connected ? 'Подключен' : 'Отключен'}
    </Status>
  );
};

export default ConnectionStatus;

// Компонент статуса подключения
