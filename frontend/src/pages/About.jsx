import React from 'react';
import { Check, MessageCircle, ShoppingBag, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { founderImage } from '../components/FounderSection';
import AnimatedHeading from '../components/AnimatedHeading';
import PageTransition from '../components/animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';

const whatsappNumber = String(import.meta.env.VITE_WHATSAPP_NUMBER || '923140576843').replace(/\D/g, '');
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Ahmed Mobile, I would like to know more about your services.')}`;

const trustPoints = ['Genuine Products', 'Expert Technicians', '100% Genuine Gear', 'Fast Turnaround'];

export default function About() {
  return (
    <PageTransition className="mx-auto max-w-7xl space-y-12 sm:space-y-16 md:space-y-24 px-4 sm:px-6 py-10 sm:py-16 md:py-20">
      
      {/* Hero Section */}
      <section className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-violet-400">Ahmed Mobile</p>
          <AnimatedHeading as="h1" className="mb-3 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f7]">
            The Story Behind Ahmed Mobile
          </AnimatedHeading>
          <p className="mb-4 sm:mb-6 text-xs sm:text-sm font-semibold uppercase tracking-wider text-violet-300">
            Founder &amp; Master Technician
          </p>
          <p className="max-w-xl text-base sm:text-lg lg:text-xl leading-[1.6] sm:leading-[1.7] text-slate-300">
            A personal standard for better technology, thoughtful advice, and repairs done with precision.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-3xl border border-violet-500/30 p-2 bg-[#12121e] shadow-[0_0_35px_rgba(139,92,246,0.2)] group"
        >
          <img 
            src={founderImage} 
            alt="Ahmed Ghulam in the Ahmed Mobile studio" 
            className="h-[260px] sm:h-[380px] lg:h-[460px] w-full rounded-2xl object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
          />
        </motion.div>
      </section>

      {/* Story Text Section */}
      <motion.section 
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-violet-400">Our story</p>
        <AnimatedHeading className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#f5f5f7]">
          Built around trust, not trends.
        </AnimatedHeading>
        <div className="space-y-4 sm:space-y-5 text-sm sm:text-base leading-[1.6] text-slate-300">
          <p>Ahmed Mobile began with a simple belief: buying or repairing a phone should feel clear, personal, and dependable. Ahmed Ghulam brought years of hands-on technical experience into a store built for people who care about the technology they use every day.</p>
          <p>From carefully selected accessories to precise mobile repairs, every recommendation is made with the customer&apos;s real needs in mind. That same care shapes our support and after-sales service.</p>
        </div>
      </motion.section>

      {/* Services Section */}
      <section>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-violet-400">What we do</p>
        <AnimatedHeading className="mb-6 sm:mb-8 text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#f5f5f7]">
          Our Services
        </AnimatedHeading>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <ServiceCard icon={ShoppingBag} title="Premium Tech Accessories">
            Curated chargers, audio, power, and mobile accessories chosen for quality, compatibility, and everyday performance.
          </ServiceCard>
          <ServiceCard icon={Wrench} title="Expert Mobile Repairs">
            From screen replacements to complex board-level repairs, we handle it all with precision.
          </ServiceCard>
        </div>
      </section>

      {/* Standard Trust Points with StaggerContainer */}
      <section>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-violet-400">Our standard</p>
        <AnimatedHeading className="mb-6 sm:mb-8 text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#f5f5f7]">
          Why Trust Us
        </AnimatedHeading>
        <StaggerContainer
          staggerDelay={0.08}
          className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4"
        >
          {trustPoints.map((point) => (
            <StaggerItem key={point}>
              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="relative overflow-hidden flex items-center gap-2.5 sm:gap-3 rounded-2xl bg-gradient-to-r from-violet-600 via-violet-700 to-purple-800 px-3.5 sm:px-5 py-3.5 sm:py-4.5 text-xs sm:text-sm font-black text-white border border-violet-400/35 shadow-[0_4px_20px_rgba(139,92,246,0.2)] group cursor-default"
              >
                <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,transparent_25%,rgba(255,255,255,0.35)_25%,rgba(255,255,255,0.35)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.35)_75%)] [background-size:24px_24px]" />
                <div className="relative z-10 w-7 h-7 rounded-lg bg-black/30 border border-white/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Check className="h-4 w-4 text-white" />
                </div>
                <span className="relative z-10">{point}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* CTA Box */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-violet-600 via-violet-700 to-purple-800 px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_0_35px_rgba(139,92,246,0.25)] border border-violet-400/35"
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,transparent_25%,rgba(255,255,255,0.35)_25%,rgba(255,255,255,0.35)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.35)_75%)] [background-size:28px_28px]" />

        <div className="relative z-10">
          <AnimatedHeading className="mb-3 sm:mb-4 text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
            Let's look after your tech.
          </AnimatedHeading>
          <p className="mx-auto mb-6 sm:mb-8 max-w-xl text-xs sm:text-base leading-[1.6] text-white/95 font-medium">
            Visit our store at Ahmed Mobile, Qasai Chowk, Hussnain Street, Tench Bhatta, Rawalpindi or message us on WhatsApp for repair and product support.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-white-cta group">
            <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" /> 
            <span>Contact Us on WhatsApp (+92 314 0576843)</span>
          </a>
        </div>
      </motion.section>

    </PageTransition>
  );
}

function ServiceCard({ icon: Icon, title, children }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ duration: 0.25 }}
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-violet-600 via-violet-700 to-purple-800 p-6 sm:p-8 shadow-[0_4px_25px_rgba(139,92,246,0.2)] border border-violet-400/35 text-white group"
    >
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,transparent_25%,rgba(255,255,255,0.35)_25%,rgba(255,255,255,0.35)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.35)_75%)] [background-size:24px_24px]" />
      
      {/* Shimmer sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-shimmer"
      />

      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-black/30 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-4 text-white group-hover:scale-115 transition-transform">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mb-2 sm:mb-3 text-xl sm:text-2xl font-black uppercase text-white tracking-tight group-hover:text-violet-100 transition-colors">
          {title}
        </h3>
        <p className="text-xs sm:text-sm leading-[1.6] text-white/95 font-medium">{children}</p>
      </div>
    </motion.div>
  );
}