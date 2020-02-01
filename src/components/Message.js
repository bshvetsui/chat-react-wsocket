import React from 'react';
import styled from 'styled-components';
import Moment from 'react-moment';
import { isImage } from '../utils/files';

const Wrapper = styled.div`
  display: flex;
  justify-content: ${props => (props.isOwn ? 'flex-end' : 'flex-start')};
  margin-bottom: 16px;
`;

const Bubble = styled.div`
  position: relative;
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 20px;
  border-bottom-right-radius: ${props => (props.isOwn ? '4px' : '20px')};
  border-bottom-left-radius: ${props => (props.isOwn ? '20px' : '4px')};
  background: ${props =>
    props.isOwn ? props.theme.colors.primary : props.theme.colors.surface};
  color: ${props => (props.isOwn ? '#fff' : props.theme.colors.text)};
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
`;

const Author = styled.div`
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 6px;
  opacity: 0.8;
`;

const Text = styled.p`
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.4;
`;

const Meta = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 8px;
  gap: 8px;
  font-size: 11px;
  opacity: 0.8;
`;

const Status = styled.span`
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const AttachmentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 8px;
  margin-top: 10px;
`;

const AttachmentCard = styled.div`
  border-radius: 12px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: inherit;
  font-size: 12px;
  text-align: center;
  padding: ${props => (props.isImage ? 0 : '12px')};
`;

const AttachmentImage = styled.img`
  display: block;
  width: 100%;
  height: 140px;
  object-fit: cover;
`;

const Reactions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
`;

const ReactionPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: ${props =>
    props.active ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.2)'};
  border-radius: 20px;
  padding: 4px 8px;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: transform 0.15s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

const ReactionSuggestion = styled(ReactionPill)`
  background: transparent;
  border: 1px dashed rgba(255, 255, 255, 0.4);
`;

const STATUS_LABELS = {
  sending: 'отправляется',
  delivered: 'доставлено',
  failed: 'ошибка',
  idle: 'доставлено',
};

const QUICK_REACTIONS = ['👍', '🔥', '😂', '🎉', '❤️'];

const formatSize = size => {
  if (!size && size !== 0) return '';
  if (size > 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} МБ`;
  if (size > 1024) return `${Math.round(size / 1024)} КБ`;
  return `${size} Б`;
};

const Message = ({ message, onReact, currentUser }) => {
  if (!message) return null;

  const {
    text,
    author,
    timestamp,
    status,
    isOwn,
    attachments = [],
    reactions = [],
  } = message;

  const normalizedReactions = reactions.map(reaction => ({
    emoji: reaction.emoji,
    count:
      typeof reaction.count === 'number'
        ? reaction.count
        : reaction.users?.length ?? 0,
    reacted:
      reaction.reacted ??
      (reaction.users ? reaction.users.includes(currentUser) : false),
  }));

  const handleReactionClick = emoji => {
    if (onReact) {
      onReact(message.id, emoji);
    }
  };

  return (
    <Wrapper isOwn={isOwn}>
      <Bubble isOwn={isOwn}>
        {author && <Author>{author}</Author>}
        {text && <Text>{text}</Text>}

        {!!attachments.length && (
          <AttachmentGrid>
            {attachments.map(file => (
              <AttachmentCard
                key={file.id || file.name}
                isImage={isImage(file)}
              >
                {isImage(file) && file.preview ? (
                  <AttachmentImage src={file.preview} alt={file.name} />
                ) : (
                  <>
                    <div>{file.name}</div>
                    {file.size ? <div>{formatSize(file.size)}</div> : null}
                  </>
                )}
              </AttachmentCard>
            ))}
          </AttachmentGrid>
        )}

        <Meta>
          {timestamp && (
            <span>
              <Moment format="HH:mm">{timestamp}</Moment>
            </span>
          )}
          <Status>{STATUS_LABELS[status] || status}</Status>
        </Meta>

        {(normalizedReactions.length > 0 || onReact) && (
          <Reactions>
            {normalizedReactions.map(reaction => (
              <ReactionPill
                key={reaction.emoji}
                active={reaction.reacted}
                type="button"
                onClick={() => handleReactionClick(reaction.emoji)}
              >
                <span>{reaction.emoji}</span>
                <span>{reaction.count}</span>
              </ReactionPill>
            ))}
            {onReact &&
              QUICK_REACTIONS.map(emoji => (
                <ReactionSuggestion
                  key={emoji}
                  type="button"
                  onClick={() => handleReactionClick(emoji)}
                >
                  {emoji}
                </ReactionSuggestion>
              ))}
          </Reactions>
        )}
      </Bubble>
    </Wrapper>
  );
};

export default Message;
