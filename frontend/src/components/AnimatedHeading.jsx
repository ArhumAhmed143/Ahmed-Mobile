import React from 'react';
import AnimatedText from './animations/AnimatedText';

/**
 * AnimatedHeading
 * Reusable heading component with letter-by-letter reveal animation.
 * Re-exports AnimatedText with backward compatibility for all props.
 */
export default function AnimatedHeading({
  as = 'h2',
  children,
  className = '',
  delay = 0,
  staggerDelay = 0.02,
  type = 'char'
}) {
  return (
    <AnimatedText
      as={as}
      className={className}
      delay={delay}
      staggerDelay={staggerDelay}
      type={type}
    >
      {children}
    </AnimatedText>
  );
}