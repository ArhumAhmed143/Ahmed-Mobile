import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

/**
 * AnimatedButton
 * Modern interactive button with:
 * - Subtle scale on hover and tap
 * - Shimmer shine overlay sweep effect
 * - Accessible loading spinner state
 */
export default function AnimatedButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
  isLoading = false,
  disabled = false,
  className = '',
  icon: Icon,
  ...props
}) {
  const baseClasses =
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-bold transition-all select-none cursor-pointer';

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-violet-600 via-violet-500 to-violet-700 text-white shadow-[0_4px_18px_rgba(139,92,246,0.4)] hover:shadow-[0_6px_26px_rgba(139,92,246,0.6)] border border-violet-400/40',
    secondary:
      'bg-white text-slate-900 shadow-md hover:bg-slate-100 border border-white/60 font-black',
    outline:
      'border border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20 hover:border-violet-400',
    ghost:
      'bg-transparent text-slate-300 hover:text-white hover:bg-white/5'
  };

  const selectedVariant = variantClasses[variant] || variantClasses.primary;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={disabled || isLoading ? {} : { scale: 1.025, y: -1 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.97, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`group ${baseClasses} ${selectedVariant} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      {...props}
    >
      {/* Subtle Shimmer Ray Sweeping across button on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shimmer"
      />

      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : Icon ? (
        <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
      ) : null}

      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
