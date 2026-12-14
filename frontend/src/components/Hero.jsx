import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Zap, 
  Star, 
  ShieldCheck 
} from 'lucide-react';
import ProductImage from './ProductImage';
import { api } from '../services/api';
import { formatCurrency } from '../utils/formatCurrency';
import AnimatedHeading from './AnimatedHeading';
import InteractiveTiltCard from './animations/InteractiveTiltCard';

export default function Hero() {
  const [featuredProduct, setFeaturedProduct] = useState(null);

  useEffect(() => {
    api.getFeaturedHighlight()
      .then(res => {
        if (res.success && res.data) {
          setFeaturedProduct(res.data);
        }
      })
      .catch(err => {
        console.warn('Hero featured highlight fetch error:', err);
        api.getFeaturedProducts()
          .then(res => {
            if (res.success && res.data?.[0]) {
              setFeaturedProduct(res.data[0]);
            }
          })
          .catch(() => {});
      });
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0d0d0f] pt-10 pb-14 sm:pt-12 sm:pb-16 md:pt-14 md:pb-24">
      {/* Background Ambient Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-[480px] w-[480px] rounded-full bg-violet-600/[0.08] blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-[400px] w-[400px] rounded-full bg-purple-500/[0.06] blur-[120px] animate-pulse-glow" style={{ animationDelay: '2.5s' }} />
      
      {/* Subtle Matrix/Grid Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.07]" 
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem',
          maskImage: 'radial-gradient(ellipse 65% 55% at 50% 45%, #000 65%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 50% 45%, #000 65%, transparent 100%)'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* Left Column: Letter-by-Letter Text & CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left z-10">

          {/* Main Heading: Letter-by-Letter Alphabet Reveal */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-3xl min-[400px]:text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase leading-[1.08] tracking-tight text-white">
              <AnimatedHeading as="span" delay={0.05} staggerDelay={0.025} className="text-white">
                PREMIUM TECH.
                SMARTER EVERY DAY.
              </AnimatedHeading>
            </h1>

            {/* Subtitle with fade-in */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-[800px] mx-auto lg:mx-0 text-slate-300 text-base sm:text-xl font-light leading-[1.6]"
            >
              Discover high-fidelity studio sound, GaN fast-chargers, luxury wearables, and precision electronics designed for your everyday life.
            </motion.p>
          </div>

          {/* Interactive CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1"
          >
            <Link
              to="/shop"
              className="btn-purple-cta w-full sm:w-auto group"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/deals"
              className="btn-white-cta w-full sm:w-auto group"
            >
              <Zap className="w-4 h-4 text-violet-600 transition-transform group-hover:scale-110" />
              <span>EXPLORE DEALS</span>
            </Link>
          </motion.div>

          {/* Social Proof Badges with Staggered Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 pt-6 border-t border-violet-500/15 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-white">4.9/5</span>
              <span className="text-slate-400 font-medium">(10k+ Customer Reviews)</span>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Genuine Tech Gear</span>
            </div>
          </motion.div>

        </div>

        {/* Right Column: 3D Floating Product Showcase */}
        <div className="lg:col-span-5 relative [perspective:1200px]">
          
          {/* Main Hero Product Display with Interactive 3D Tilt */}
          <InteractiveTiltCard maxTilt={6} scaleOnHover={1.015}>
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-violet-500/30 bg-gradient-to-b from-[#18182a] via-[#12121e] to-[#0e0e16] p-5 sm:p-7 shadow-[0_0_40px_rgba(139,92,246,0.22)] group"
            >
              
              {/* Top Showcase Label & Price */}
              <div className="flex items-center justify-between mb-4 z-10 relative">
                <span className="px-3 py-1 rounded-full bg-violet-600/25 border border-violet-400/40 text-violet-200 text-[11px] font-bold uppercase tracking-wider">
                  FEATURED HIGHLIGHT
                </span>
                <span className="text-xl sm:text-2xl font-black font-mono text-white">
                  {formatCurrency(featuredProduct?.price || 1500)}
                </span>
              </div>

              {/* Main Product Image with subtle floating hover */}
              <Link to={`/product/${featuredProduct?.id || 1}`} className="block relative">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  <ProductImage 
                    imageUrl={featuredProduct?.primary_image || featuredProduct?.image_url || featuredProduct?.image || '/uploads/products/product-1786174016533-471374403.jpeg'} 
                    productId={featuredProduct?.id || 1} 
                    category={featuredProduct?.category_name || 'Audio'} 
                    className="h-64 sm:h-72 md:h-80 [&>img]:object-contain" 
                    iconSize={84} 
                    alt={featuredProduct?.name || 'P9 Wireless Pro Headphones'}
                    loading="eager"
                  />
                </motion.div>
              </Link>

              {/* Product Meta Info */}
              <div className="mt-5 space-y-2 relative z-10">
                <Link to={`/product/${featuredProduct?.id || 1}`}>
                  <h3 className="text-lg sm:text-xl font-black text-white group-hover:text-violet-300 transition-colors">
                    {featuredProduct?.name || 'P9 Wireless Pro Headphones'}
                  </h3>
                </Link>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {featuredProduct?.description || 'Spatial audio, active noise cancellation, memory foam ear cushions & titanium chassis.'}
                </p>
                
                <div className="pt-3 flex items-center justify-between border-t border-violet-500/15">
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    In Stock &amp; Ready to Ship
                  </span>
                  <Link to={`/product/${featuredProduct?.id || 1}`} className="text-xs font-bold text-violet-400 hover:text-violet-300 hover:underline">
                    View Specs →
                  </Link>
                </div>
              </div>

            </motion.div>
          </InteractiveTiltCard>

        </div>

      </div>
    </section>
  );
}
