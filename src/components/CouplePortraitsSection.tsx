import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface CouplePortraitsSectionProps {
  onOpenPhoto?: (src: string) => void;
}

export const CouplePortraitsSection: React.FC<CouplePortraitsSectionProps> = ({ onOpenPhoto }) => {
  return (
    <section
      aria-label="Chân dung Chú Rể và Cô Dâu"
      className="relative w-full bg-white"
      style={{ height: 'calc(612.8 * var(--u))' }}
    >
      {/* Groom Solo Portrait (y: 841.8 -> local top: 0) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.couplePortraits.leftGroomPhoto)}
        aria-label="Phóng to ảnh Chú rể Nguyễn Minh Tiến"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="group absolute cursor-pointer overflow-hidden bg-white p-0"
        style={{
          top: 0,
          left: 'calc(9.1 * var(--u))',
          width: 'calc(190.4 * var(--u))',
          height: 'calc(280.7 * var(--u))',
          zIndex: 45,
          border: 'calc(7 * var(--u)) solid #ffffff',
          boxShadow: 'rgba(0, 0, 0, 0.25) 0px calc(2 * var(--u)) calc(8 * var(--u)) 0px',
        }}
      >
        <img
          src={weddingData.couplePortraits.leftGroomPhoto}
          alt="Chú rể Nguyễn Minh Tiến"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </motion.button>

      {/* Right Top Script Caption: Cô dâu (y: 851.9 -> local top: 10.1) */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-[#000624]"
        style={{
          top: 'calc(10.1 * var(--u))',
          left: 'calc(201.8 * var(--u))',
          width: 'calc(181.7 * var(--u))',
          height: 'calc(26.2 * var(--u))',
          zIndex: 32,
          fontFamily: '"Arcittya Begatri", cursive',
          fontSize: 'calc(21.84 * var(--u))',
          lineHeight: 'calc(26.208 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.bride.role}
      </motion.p>

      {/* Right Top Name: LAN HƯƠNG (y: 876.4 -> local top: 34.6) */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center uppercase text-[#000624]"
        style={{
          top: 'calc(34.6 * var(--u))',
          left: 'calc(201.8 * var(--u))',
          width: 'calc(181.7 * var(--u))',
          height: 'calc(18.7 * var(--u))',
          zIndex: 24,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.bride.upperName}
      </motion.p>

      {/* Bride Seated Solo Portrait (y: 899 -> local top: 57.2) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.couplePortraits.rightBridePhoto)}
        aria-label="Phóng to ảnh Cô dâu Phạm Lan Hương"
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="group absolute cursor-pointer overflow-hidden bg-white p-0"
        style={{
          top: 'calc(57.2 * var(--u))',
          left: 'calc(199.5 * var(--u))',
          width: 'calc(184 * var(--u))',
          height: 'calc(277.2 * var(--u))',
          zIndex: 44,
          border: 'calc(7 * var(--u)) solid #ffffff',
          boxShadow: 'rgba(0, 0, 0, 0.25) 0px calc(2 * var(--u)) calc(8 * var(--u)) 0px',
        }}
      >
        <img
          src={weddingData.couplePortraits.rightBridePhoto}
          alt="Cô dâu Phạm Lan Hương"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </motion.button>

      {/* Left Bottom Script Caption: Chú rể (y: 1125.2 -> local top: 283.4) */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-[#000624]"
        style={{
          top: 'calc(283.4 * var(--u))',
          left: 'calc(8.7 * var(--u))',
          width: 'calc(181.7 * var(--u))',
          height: 'calc(26.2 * var(--u))',
          zIndex: 11,
          fontFamily: '"Arcittya Begatri", cursive',
          fontSize: 'calc(21.84 * var(--u))',
          lineHeight: 'calc(26.208 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.groom.role}
      </motion.p>

      {/* Left Bottom Name: MINH TIẾN (y: 1149.5 -> local top: 307.7) */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center uppercase text-[#000624]"
        style={{
          top: 'calc(307.7 * var(--u))',
          left: 'calc(8.7 * var(--u))',
          width: 'calc(181.7 * var(--u))',
          height: 'calc(18.7 * var(--u))',
          zIndex: 42,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.groom.upperName}
      </motion.p>

      {/* Poetic Couple Quote Block (y: 1219.4 -> local top: 377.6) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-[#000624]"
        style={{
          top: 'calc(377.6 * var(--u))',
          left: 'calc(9.1 * var(--u))',
          width: 'calc(374.2 * var(--u))',
          zIndex: 40,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        <p>{weddingData.couplePortraits.quoteParagraph1}</p>
        <p>{weddingData.couplePortraits.quoteParagraph2}</p>
      </motion.div>
    </section>
  );
};
