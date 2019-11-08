import React from 'react';
import { useSpring, animated } from 'react-spring';
import Message from './Message';

const AnimatedMessage = (props) => {
  const animation = useSpring({
    from: { opacity: 0, transform: 'translateY(20px)' },
    config: { tension: 300, friction: 20 },
    to: { opacity: 1, transform: 'translateY(0)' },
  });

  return (
    <animated.div style={animation}>
      <Message {...props} />
    </animated.div>
  );
};

export default AnimatedMessage;
