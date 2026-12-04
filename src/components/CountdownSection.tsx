import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeLeft = (targetIso: string): TimeLeft => {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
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

  const tiles = [
    { value: timeLeft.days, label: 'ngày' },
    { value: timeLeft.hours, label: 'giờ' },
    { value: timeLeft.minutes, label: 'phút' },
    { value: timeLeft.seconds, label: 'giây' },
  ];

  return (
    <section
      aria-label="Đếm ngược ngày cưới"
      className="relative w-full bg-white"
      style={{ height: 'calc(188.8 * var(--u))' }}
    >
      {/* y: 653 -> local top: 0 */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 text-center uppercase text-[#000624]"
        style={{
          top: 0,
          height: 'calc(53.8 * var(--u))',
          zIndex: 27,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(17.94 * var(--u))',
          lineHeight: 'calc(26.91 * var(--u))',
          fontWeight: 400,
        }}
      >
        <p>{weddingData.countdown.eyebrowTop}</p>
        <p>{weddingData.countdown.eyebrowBottom}</p>
      </motion.div>

      {/* y: 736.4 -> local top: 83.4 */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.08, ease: 'easeOut' }}
        className="absolute grid grid-cols-4"
        style={{
          top: 'calc(83.4 * var(--u))',
          left: 'calc(60.7 * var(--u))',
          width: 'calc(267.8 * var(--u))',
          height: 'calc(54 * var(--u))',
          gap: 'calc(10 * var(--u))',
          zIndex: 68,
        }}
      >
        {tiles.map((t) => (
          <div
            key={t.label}
            className="flex flex-col items-center justify-center bg-[#525530] text-white"
            style={{
              height: 'calc(54 * var(--u))',
              borderRadius: 'calc(4 * var(--u))',
              fontFamily: '"Lora Regular", "Lora", Georgia, serif',
              fontSize: 'calc(12.48 * var(--u))',
              lineHeight: 'calc(16.5 * var(--u))',
              fontWeight: 400,
            }}
          >
            <span>{t.value}</span>
            <span>{t.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};
