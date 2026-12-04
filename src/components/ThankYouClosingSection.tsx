import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface ThankYouClosingSectionProps {
  onOpenPhoto?: (src: string) => void;
}

export const ThankYouClosingSection: React.FC<ThankYouClosingSectionProps> = ({ onOpenPhoto }) => {
  return (
    <section
      aria-label="Lời cảm ơn và ảnh kết"
      className="relative w-full bg-white"
      style={{ height: 'calc(667.9 * var(--u))' }}
    >
      {/* Glossy 3D Red Heart (y: 4290 -> local top: 0) */}
      <motion.img
        src={weddingData.ornaments.thankYouHeart}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 0,
          left: 'calc(137.3 * var(--u))',
          width: 'calc(131 * var(--u))',
          height: 'calc(121.7 * var(--u))',
          zIndex: 100,
        }}
      />

      {/* Coral Pink Thank You Box (y: 4367 -> local top: 77) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="absolute"
        style={{
          top: 'calc(77 * var(--u))',
          left: 'calc(102.6 * var(--u))',
          width: 'calc(184.6 * var(--u))',
          height: 'calc(110.9 * var(--u))',
          backgroundColor: 'rgba(222, 65, 95, 0.86)',
          zIndex: 99,
        }}
      />

      {/* "Thank you" BucThu Script (y: 4422.5 -> local top: 132.5) */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 text-center text-white"
        style={{
          top: 'calc(132.5 * var(--u))',
          height: 'calc(93.6 * var(--u))',
          zIndex: 101,
          fontFamily: '"BucThu", cursive',
          fontSize: 'calc(39 * var(--u))',
          lineHeight: 'calc(46.8 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.closing.title}
      </motion.p>

      {/* Gratitude Paragraph (y: 4510.6 -> local top: 220.6) */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center"
        style={{
          top: 'calc(220.6 * var(--u))',
          left: 'calc(0.6 * var(--u))',
          width: 'calc(389.2 * var(--u))',
          zIndex: 5,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          color: '#E1163C',
          fontWeight: 400,
        }}
      >
        {weddingData.closing.message}
      </motion.p>

      {/* Closing Masked Feathered Portrait (y: 4563.9 -> local top: 273.9) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.closing.image)}
        aria-label="Phóng to ảnh kết Minh Tiến và Lan Hương"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="group absolute cursor-pointer overflow-hidden p-0"
        style={{
          top: 'calc(273.9 * var(--u))',
          left: 'calc(0.6 * var(--u))',
          width: 'calc(389.2 * var(--u))',
          height: 'calc(394 * var(--u))',
          zIndex: 0,
          WebkitMaskImage: `url(${weddingData.ornaments.closingMask})`,
          maskImage: `url(${weddingData.ornaments.closingMask})`,
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      >
        <img
          src={weddingData.closing.image}
          alt="Minh Tiến và Lan Hương — Trân trọng cảm ơn"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </motion.button>
    </section>
  );
};
