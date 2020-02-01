import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background: ${props => props.theme.colors.primary};
  color: white;
  padding: 20px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Title = styled.h1`
  font-size: 22px;
  font-weight: 700;
  margin: 0;
`;

const Subtitle = styled.div`
  font-size: 13px;
  opacity: 0.85;
  display: flex;
  gap: 6px;
  align-items: center;
`;

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

const StatusDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => (props.online ? '#4cd964' : '#ff8c5f')};
  display: inline-block;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ThemeToggle = styled.button`
  border: none;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 12px;
  padding: 8px 12px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
`;

const Header = ({ title, subtitle, status, onToggleTheme, themeMode }) => {
  const online = status === 'online';

  return (
    <HeaderContainer>
      <TitleGroup>
        <Title>{title}</Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </TitleGroup>

      <Actions>
        {status && (
          <StatusBadge>
            <StatusDot online={online} />
            {online ? 'Онлайн' : 'Оффлайн'}
          </StatusBadge>
        )}
        <ThemeToggle type="button" onClick={onToggleTheme}>
          {themeMode === 'dark' ? '🌙 Dark' : '☀️ Light'}
        </ThemeToggle>
      </Actions>
    </HeaderContainer>
  );
};

export default Header;

// Заголовок чата с переключением темы
