import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedText
 * Renders text with an alphabet-by-alphabet (character-by-character)
 * or word-by-word reveal animation inspired by modern high-end portfolio aesthetics.
 * 
 * Features:
 * - Opacity + translate + subtle blur clearing + slight scale
 * - Fast, premium staggered timing (approx 0.02s per char)
 * - Correct word wrapping preservation (no broken lines mid-word)
 * - Accessible: screen readers read clean aria-label
 * - Respects prefers-reduced-motion
 */
export default function AnimatedText({
  text,
  children,
  as = 'h2',
  className = '',
  delay = 0,
  staggerDelay = 0.022,
  duration = 0.38,
  type = 'char', // 'char' | 'word'
  once = true,
  threshold = 0.2
}) {
  const shouldReduceMotion = useReducedMotion();
  const rawContent = text ?? (typeof children === 'string' ? children : String(children ?? ''));
  const Component = motion[as] || motion.h2;

  // If reduced motion is requested, render clean without staggered animations
  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{rawContent}</PlainTag>;
  }

  const words = rawContent.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: type === 'char' ? staggerDelay : 0.08
      }
    }
  };

  const charVariants = {
    hidden: {
      opacity: 0,
      y: 14,
      filter: 'blur(5px)',
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1] // smooth cubic-bezier easeOut
      }
    }
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 16,
      filter: 'blur(4px)'
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: duration * 1.1,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <Component
      className={`${className} inline-flex flex-wrap`}
      aria-label={rawContent}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: '-40px' }}
      variants={containerVariants}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {type === 'char' ? (
            word.split('').map((char, charIndex) => (
              <motion.span
                key={`${wordIndex}-${charIndex}`}
                aria-hidden="true"
                variants={charVariants}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            ))
          ) : (
            <motion.span
              aria-hidden="true"
              variants={wordVariants}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
          )}
          {/* Add a space between words, keeping wrapping natural */}
          {wordIndex < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </Component>
  );
}
