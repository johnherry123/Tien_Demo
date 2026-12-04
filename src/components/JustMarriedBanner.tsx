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
      </motion.button>

      {/* "Just" Brush Script Overlay (y: 1585.3 -> local top: 130.7) */}
      <motion.span
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 text-center text-white"
        style={{
          top: 'calc(130.7 * var(--u))',
          height: 'calc(98.3 * var(--u))',
          zIndex: 15,
          fontFamily: '"High Spirited", cursive',
          fontSize: 'calc(65.52 * var(--u))',
          lineHeight: 'calc(98.28 * var(--u))',
          fontWeight: 400,
          textShadow: '0 calc(2 * var(--u)) calc(14 * var(--u)) rgba(20, 14, 12, 0.45)',
        }}
      >
        Just
      </motion.span>

      {/* "MARRIED" Display Overlay (y: 1691.7 -> local top: 237.1) */}
      <motion.span
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 text-center uppercase text-white"
        style={{
          top: 'calc(237.1 * var(--u))',
          height: 'calc(76 * var(--u))',
          zIndex: 3,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(50.7 * var(--u))',
          lineHeight: 'calc(76.05 * var(--u))',
          fontWeight: 400,
          textShadow: '0 calc(2 * var(--u)) calc(16 * var(--u)) rgba(20, 14, 12, 0.48)',
        }}
      >
        MARRIED
      </motion.span>
    </section>
  );
};
