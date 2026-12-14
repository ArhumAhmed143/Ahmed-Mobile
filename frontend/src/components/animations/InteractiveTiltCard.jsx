import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/**
 * InteractiveTiltCard
 * Provides subtle, premium 3D perspective mouse tilt response and glare highlight.
 * Automatically disabled on touch screens / mobile to prevent scroll interference.
 */
export default function InteractiveTiltCard({
  children,
  className = '',
  maxTilt = 8, // subtle max degrees
  scaleOnHover = 1.02,
  glare = true
}) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 260 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  if (shouldReduceMotion || isTouchDevice) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (event) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const clientX = event.clientX - rect.left;
    const clientY = event.clientY - rect.top;
    x.set(clientX / rect.width);
    y.set(clientY / rect.height);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div style={{ perspective: 1200 }} className="relative">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        animate={{
          scale: isHovered ? scaleOnHover : 1
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className={`relative ${className}`}
      >
        {children}

        {/* Subtle Specular Glare Overlay */}
        {glare && isHovered && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-inherit opacity-30 transition-opacity duration-300"
            style={{
              borderRadius: 'inherit',
              background: `radial-gradient(circle 320px at ${glareX} ${glareY}, rgba(255, 255, 255, 0.12), transparent 70%)`
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
