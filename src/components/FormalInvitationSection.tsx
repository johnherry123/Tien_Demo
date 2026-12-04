import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

export const FormalInvitationSection: React.FC = () => {
  return (
    <section
      aria-label="Thông tin gia đình hai bên và lời mời chính thức"
      className="relative w-full bg-white text-[#000624]"
      style={{ height: 'calc(428.4 * var(--u))' }}
    >
      {/* Heading (y: 1794.7 -> local top: 0) */}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 text-center font-bold uppercase text-[#000624]"
        style={{
          top: 0,
          zIndex: 22,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(14.82 * var(--u))',
          lineHeight: 'calc(22.23 * var(--u))',
        }}
      >
        {weddingData.formalInvitation.headingLine1}
        <br />
        {weddingData.formalInvitation.headingLine2}
      </motion.h2>

      {/* NHÀ TRAI (y: 1888 -> local top: 93.3) */}
      <motion.p
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center font-bold uppercase text-[#000624]"
        style={{
          top: 'calc(93.3 * var(--u))',
          left: 'calc(0 * var(--u))',
          width: 'calc(194.2 * var(--u))',
          zIndex: 39,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
        }}
      >
        {weddingData.groom.sideLabel}
      </motion.p>

      {/* NHÀ GÁI (y: 1888 -> local top: 93.3) */}
      <motion.p
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center font-bold uppercase text-[#000624]"
        style={{
          top: 'calc(93.3 * var(--u))',
          left: 'calc(195.8 * var(--u))',
          width: 'calc(194.2 * var(--u))',
          zIndex: 19,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
        }}
      >
        {weddingData.bride.sideLabel}
      </motion.p>

      {/* Groom Parents (y: 1919 -> local top: 124.3) */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-[#000624]"
        style={{
          top: 'calc(124.3 * var(--u))',
          left: 'calc(0.2 * var(--u))',
          width: 'calc(201.8 * var(--u))',
          zIndex: 17,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        <p>{weddingData.groom.fatherName}</p>
        <p>{weddingData.groom.motherName}</p>
      </motion.div>

      {/* Bride Parents (y: 1919 -> local top: 124.3) */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-[#000624]"
        style={{
          top: 'calc(124.3 * var(--u))',
          left: 'calc(202.1 * var(--u))',
          width: 'calc(181.3 * var(--u))',
          zIndex: 33,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        <p>{weddingData.bride.fatherName}</p>
        <p>{weddingData.bride.motherName}</p>
      </motion.div>

      {/* Calligraphic Couple Names (y: 1944 -> local top: 149.3) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="absolute flex flex-col items-center justify-center text-center text-[#000624]"
        style={{
          top: 'calc(149.3 * var(--u))',
          left: 'calc(0.4 * var(--u))',
          width: 'calc(389.2 * var(--u))',
          height: 'calc(241.8 * var(--u))',
          zIndex: 2,
          fontFamily: '"BucThu", cursive',
          fontSize: 'calc(48.36 * var(--u))',
          lineHeight: 'calc(48.36 * var(--u))',
          fontWeight: 400,
        }}
      >
        <p>{weddingData.groom.shortName}</p>
        <p>&amp;</p>
        <p>{weddingData.bride.shortName}</p>
      </motion.div>
    </section>
  );
};
