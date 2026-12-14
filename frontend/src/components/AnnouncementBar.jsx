import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const messages = [
  'Complimentary delivery on orders above Rs 3,000',
  'Shop the seasonal sale — save up to 40%',
  'Cash on delivery available across Pakistan'
];

export default function AnnouncementBar() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setMessageIndex((currentIndex) => (currentIndex + 1) % messages.length);
    }, 3000);

    return () => window.clearInterval(rotation);
  }, []);

  return (
    <div className="store-promo-bar relative z-50 flex min-h-8 items-center justify-center overflow-hidden px-4 py-1 text-center text-[10px] font-semibold tracking-wide sm:text-xs">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={messageIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="truncate"
        >
          {messages[messageIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}