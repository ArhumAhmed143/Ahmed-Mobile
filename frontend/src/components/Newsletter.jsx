import React, { useState } from 'react';
import { Mail, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { api } from '../services/api';
import AnimatedHeading from './AnimatedHeading';
import { motion, AnimatePresence } from 'framer-motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || isSubmitting) return;
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await api.subscribeNewsletter(email.trim());
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Subscription failed. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-20 md:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-violet-600 via-violet-700 to-purple-800 p-8 sm:p-12 md:p-14 text-center shadow-[0_0_40px_rgba(139,92,246,0.28)] border border-violet-400/35"
        >
          {/* Diagonal striped pattern */}
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(135deg,transparent_25%,rgba(255,255,255,0.35)_25%,rgba(255,255,255,0.35)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.35)_75%)] [background-size:28px_28px]" />

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-black/30 backdrop-blur-md mx-auto flex items-center justify-center text-white mb-5 sm:mb-6 border border-white/20 shadow-lg">
              <Sparkles className="w-6 h-6 text-violet-200 animate-pulse" />
            </div>

            <AnimatedHeading className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
              Subscribe to Our Newsletter
            </AnimatedHeading>

            <p className="text-xs md:text-sm text-white/95 font-medium max-w-xl mx-auto mt-3 leading-relaxed">
              Get exclusive deals, VIP flash discounts, and new arrivals straight to your inbox
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="mt-8 bg-black/40 border border-white/30 rounded-2xl p-4 inline-flex items-center gap-3 text-white text-sm font-semibold backdrop-blur-md shadow-xl"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Thank you for subscribing! Check your email for exclusive deals.</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-violet-200 absolute left-4 top-4" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#0d0d0f]/90 border-2 border-white/30 focus:border-white focus:shadow-[0_0_20px_rgba(255,255,255,0.2)] rounded-xl pl-11 pr-4 py-3.5 text-xs text-white placeholder-white/70 focus:outline-none shadow-lg transition-all"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-white-cta whitespace-nowrap disabled:opacity-60 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Subscribing...' : 'Subscribe'}</span>
                    <Send className="w-3.5 h-3.5 ml-1" />
                  </motion.button>
                </form>
              )}
            </AnimatePresence>

            {errorMessage && (
              <p className="mt-3 text-xs font-semibold text-red-300" role="alert">{errorMessage}</p>
            )}

            <p className="text-xs text-white/90 font-medium mt-4">
              We respect your privacy. Unsubscribe at any time. No spam ever.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
