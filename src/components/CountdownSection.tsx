import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const OliveDigitTile: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center justify-center rounded-md bg-[#525530] px-2 py-3 text-white shadow-[0_8px_20px_-8px_rgba(40,42,20,0.45)] sm:py-3.5">
      <div className="relative flex h-7 w-full items-center justify-center overflow-hidden sm:h-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="block font-serif text-xl font-semibold leading-none tracking-wide sm:text-2xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 font-serif text-[11px] font-normal tracking-wide text-white/90 sm:text-xs">
        {label}
      </span>
    </div>
  );
};

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(weddingData.countdown.targetIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingData.countdown.targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-label="Đếm ngược ngày cưới"
      className="bg-white px-5 pb-12 pt-4 text-center sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[330px]"
      >
        <p className="font-serif text-base font-medium uppercase tracking-[0.12em] text-[#000624] sm:text-lg">
          {weddingData.countdown.eyebrowTop}
          <br />
          {weddingData.countdown.eyebrowBottom}
        </p>

        <div className="mt-5 grid grid-cols-4 gap-3">
          <OliveDigitTile value={timeLeft.days} label="ngày" />
          <OliveDigitTile value={timeLeft.hours} label="giờ" />
          <OliveDigitTile value={timeLeft.minutes} label="phút" />
          <OliveDigitTile value={timeLeft.seconds} label="giây" />
        </div>
      </motion.div>
    </section>
  );
};
