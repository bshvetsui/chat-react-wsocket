import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.div\`
  background: \${props => props.theme.colors.primary};
  color: white;
  padding: 0 24px;
  display: flex;
  align-items: center;
\`;

const Header = ({ title }) => {
  return <HeaderContainer>{title}</HeaderContainer>;
};

export default Header;

// Заголовок чата
