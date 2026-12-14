import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const variantDefinitions = {
  'fade-up': {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 }
  },
  'fade-down': {
    hidden: { opacity: 0, y: -32 },
    visible: { opacity: 1, y: 0 }
  },
  'fade-in': {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  'slide-left': {
    hidden: { opacity: 0, x: -44 },
    visible: { opacity: 1, x: 0 }
  },
  'slide-right': {
    hidden: { opacity: 0, x: 44 },
    visible: { opacity: 1, x: 0 }
  },
  'scale-in': {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 }
  },
  '3d-perspective': {
    hidden: { opacity: 0, scale: 0.88, rotateX: 12, y: 24 },
    visible: { opacity: 1, scale: 1, rotateX: 0, y: 0 }
  }
};

/**
 * RevealOnScroll
 * Smoothly animates content when it enters the viewport.
 * Triggers only once by default to prevent irritating continuous re-animations.
 */
export default function RevealOnScroll({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.55,
  className = '',
  once = true,
  threshold = 0.15,
  as = 'div'
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const selectedVariant = variantDefinitions[variant] || variantDefinitions['fade-up'];

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: '-50px' }}
      variants={{
        hidden: selectedVariant.hidden,
        visible: {
          ...selectedVariant.visible,
          transition: {
            duration,
            delay,
            ease: [0.22, 1, 0.36, 1] // Apple/modern portfolio smooth easeOut
          }
        }
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
