import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedHeading from './AnimatedHeading';

export default function PromoBanner() {
  return (
    <section className="px-4 sm:px-6 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-violet-600 via-violet-700 to-purple-800 px-6 py-12 text-center shadow-[0_0_35px_rgba(139,92,246,0.22)] sm:px-10 border border-violet-400/35"
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,transparent_25%,rgba(255,255,255,0.35)_25%,rgba(255,255,255,0.35)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.35)_75%)] [background-size:28px_28px]" />
        
        {/* Shimmer sweep effect on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shimmer"
        />

        <div className="relative z-10">
          <Sparkles className="mx-auto mb-3 h-6 w-6 text-violet-200 animate-pulse" />
          <AnimatedHeading className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
            MEGA SALE - UPTO 40% OFF
          </AnimatedHeading>
          <p className="mt-3 text-sm text-white/95 font-medium sm:text-base">
            Limited time offer on premium mobile audio, chargers &amp; smart tech accessories
          </p>
          <Link to="/shop" className="btn-white-cta mt-7 group">
            <span>Shop Now</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}