import React from 'react';
import styled from 'styled-components';

const Avatar = styled.div\`
  width: 36px;
  height: 36px;
  border-radius: 100%;
  background: \${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 14px;
\`;

const getColorFromName = (name) => {
  const colors = ['#0084ff', '#44bec7', '#ffc300', '#fa3c4c', '#d696bb'];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

const UserAvatar = ({ name }) => {
  const initial = name ? name[0].toUpperCase() : '?';
  const color = getColorFromName(name);

  return <Avatar color={color}>{initial}</Avatar>;
};

export default UserAvatar;
