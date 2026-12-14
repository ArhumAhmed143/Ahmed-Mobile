import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * PageTransition
 * Wraps page contents to provide a snappy, premium entrance transition.
 * Fast duration (~0.24s) to ensure page switches feel instantaneous and silky.
 */
export default function PageTransition({ children, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
