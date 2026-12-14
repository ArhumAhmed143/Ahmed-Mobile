import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * StaggerContainer
 * Parent component that triggers smooth staggered entrance of its children when in view.
 */
export function StaggerContainer({
  children,
  staggerDelay = 0.08,
  delayChildren = 0.05,
  className = '',
  once = true,
  threshold = 0.1,
  as = 'div'
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren
      }
    }
  };

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold, margin: '-40px' }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </Component>
  );
}

/**
 * StaggerItem
 * Individual child item inside StaggerContainer.
 */
export function StaggerItem({
  children,
  className = '',
  yOffset = 24,
  duration = 0.45,
  as = 'div'
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const itemVariants = {
    hidden: { opacity: 0, y: yOffset, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <Component variants={itemVariants} className={className}>
      {children}
    </Component>
  );
}

export default StaggerContainer;
