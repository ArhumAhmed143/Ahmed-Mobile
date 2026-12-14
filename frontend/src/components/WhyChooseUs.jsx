import React from 'react';
import { ShieldCheck, Award, Truck, Headphones } from 'lucide-react';
import { FEATURES } from '../data/mockData';
import AnimatedHeading from './AnimatedHeading';
import { StaggerContainer, StaggerItem } from './animations/StaggerContainer';
import { motion } from 'framer-motion';

const iconMap = {
  ShieldCheck,
  Award,
  Truck,
  Headphones
};

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-10">
        
        {/* Section Header with Alphabet Reveal */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-violet-400">The Ahmed Mobile Standard</span>
          <AnimatedHeading className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
            WHY CHOOSE AHMED MOBILE
          </AnimatedHeading>
          <p className="text-xs text-slate-400">
            We deliver uncompromising craftsmanship, rapid fulfillment, and dedicated VIP support.
          </p>
        </div>

        {/* Features Staggered Grid */}
        <StaggerContainer
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURES.map((item) => {
            const IconComp = iconMap[item.iconName] || ShieldCheck;
            return (
              <StaggerItem key={item.id}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-violet-700 to-purple-800 p-6 flex flex-col items-start gap-4 border border-violet-400/35 shadow-[0_4px_20px_rgba(139,92,246,0.22)] hover:shadow-[0_8px_30px_rgba(139,92,246,0.4)] transition-all group cursor-default"
                >
                  {/* Diagonal striped pattern */}
                  <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,transparent_25%,rgba(255,255,255,0.35)_25%,rgba(255,255,255,0.35)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.35)_75%)] [background-size:24px_24px]" />

                  {/* Shimmer sweep effect */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shimmer"
                  />

                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white group-hover:scale-115 group-hover:rotate-6 transition-transform duration-300 shadow-md">
                    <IconComp className="w-7 h-7" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-black uppercase text-white tracking-tight group-hover:text-violet-100 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-violet-100 font-medium mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}
