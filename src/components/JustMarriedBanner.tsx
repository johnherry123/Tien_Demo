import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface JustMarriedBannerProps {
  onOpenPhoto?: (src: string) => void;
}

export const JustMarriedBanner: React.FC<JustMarriedBannerProps> = ({ onOpenPhoto }) => {
  return (
    <section
      aria-label="Just Married — Minh Tiến và Lan Hương"
      className="relative w-full bg-white"
      style={{ height: 'calc(340.1 * var(--u))' }}
    >
      {/* Main Just Married Photo (y: 1454.6 -> local top: 0) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.justMarriedBanner.image)}
        aria-label="Phóng to ảnh Just Married"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="group absolute cursor-pointer overflow-hidden p-0"
        style={{
          top: 0,
          left: 'calc(8.9 * var(--u))',
          width: 'calc(372.3 * var(--u))',
          height: 'calc(313 * var(--u))',
          zIndex: 0,
        }}
      >
        <img
          src={weddingData.justMarriedBanner.image}
          alt="Minh Tiến và Lan Hương vẫy tay — Just Married"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {/* Subtle Warm Dark-Olive Bottom Scrim for High-Contrast Typography Over White Gown */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{
            height: '52%',
            background:
              'linear-gradient(to top, rgba(34, 36, 18, 0.78) 0%, rgba(44, 46, 24, 0.45) 55%, rgba(44, 46, 24, 0) 100%)',
          }}
        />
      </motion.button>

      {/* "Just" Script Overlay */}
      <motion.span
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 text-center"
        style={{
          top: 'calc(190 * var(--u))',
          height: 'calc(64 * var(--u))',
          zIndex: 15,
          fontFamily: '"BucThu", "High Spirited", cursive',
          fontSize: 'calc(46 * var(--u))',
          lineHeight: 'calc(58 * var(--u))',
          fontWeight: 400,
          color: '#F5E7B8',
          textShadow: '0 calc(2 * var(--u)) calc(10 * var(--u)) rgba(18, 18, 10, 0.55)',
        }}
      >
        Just
      </motion.span>

      {/* "MARRIED" Editorial Display Overlay */}
      <motion.span
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 text-center uppercase text-[#FCF9F2]"
        style={{
          top: 'calc(240 * var(--u))',
          height: 'calc(56 * var(--u))',
          zIndex: 16,
          fontFamily: '"Binerka", "Lora Regular", Georgia, serif',
          fontSize: 'calc(40 * var(--u))',
          lineHeight: 'calc(50 * var(--u))',
          letterSpacing: '0.16em',
          fontWeight: 400,
          textShadow: '0 calc(2 * var(--u)) calc(14 * var(--u)) rgba(18, 18, 10, 0.6)',
        }}
      >
        MARRIED
      </motion.span>
    </section>
  );
};
