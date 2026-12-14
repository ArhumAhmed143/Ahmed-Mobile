import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * FloatingElement
 * Gives elements a gentle, natural levitation/floating float cycle.
 */
export default function FloatingElement({
  children,
  className = '',
  amplitude = 8, // pixels to float up/down
  duration = 3.5, // seconds for one complete cycle
  delay = 0,
  rotateAmplitude = 0 // degrees to slightly rock
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{
        y: [0, -amplitude, 0],
        rotate: rotateAmplitude ? [0, rotateAmplitude, -rotateAmplitude, 0] : 0
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut',
        delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
