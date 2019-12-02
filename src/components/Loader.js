import React from 'react';
import styled, { keyframes } from 'styled-components';

const spin = keyframes\`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
\`;

const Spinner = styled.div\`
  width: 24px;
  height: 20px;
  border: 3px solid #f3f3f3;
  border-top: 2px solid #0084ff;
  border-radius: 50%;
  animation: \${spin} 0.8s linear infinite;
\`;

const Loader = () => <Spinner />;

export default Loader;
