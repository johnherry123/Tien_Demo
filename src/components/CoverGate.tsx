import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface CoverGateProps {
  guestName: string;
  onOpen: () => void;
}

export const CoverGate: React.FC<CoverGateProps> = ({ guestName, onOpen }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleDismiss = () => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      onOpen();
    }, 620);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Thiệp mời thành hôn Minh Tiến và Lan Hương"
      initial={{ opacity: 1 }}
      animate={{ opacity: isClosing ? 0 : 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] overflow-hidden bg-[#2A211C]"
      style={{ pointerEvents: isClosing ? 'none' : 'auto' }}
    >
      {/* Background Cover Photo with Exact Cinelove Slow Ken Burns + Safe Face Framing on Desktop */}
      <img
        src={weddingData.cover.image}
        alt="Nguyễn Minh Tiến và Phạm Lan Hương"
        className="cover-ken-burns absolute inset-0 h-full w-full object-cover object-[50%_50%] md:object-[50%_22%]"
      />

      {/* Exact Dark Bottom Vignette Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(rgba(20, 14, 12, 0) 30%, rgba(20, 14, 12, 0.6) 56%, rgba(20, 14, 12, 0.95) 100%)',
        }}
      />

      {/* Exact Bottom-Aligned Cinelove Typography Stack */}
      <div
        className="absolute inset-x-0 bottom-0 mx-auto flex w-full flex-col text-left lg:w-[500px]"
        style={{
          padding: '0 calc(23.4 * var(--u)) calc(42.2 * var(--u)) calc(23.4 * var(--u))',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
          style={{
            fontFamily: '"Ebgaramond Regular", Georgia, serif',
            fontSize: 'calc(12.87 * var(--u))',
            letterSpacing: 'calc(3.6036 * var(--u))',
            lineHeight: 'calc(19.3 * var(--u))',
            color: '#EE0B2F',
            textTransform: 'uppercase',
          }}
        >
          {weddingData.cover.eyebrowTop}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: 'easeOut' }}
          style={{
            fontFamily: '"Ebgaramond Regular", Georgia, serif',
            fontSize: 'calc(24.96 * var(--u))',
            lineHeight: 'calc(29.95 * var(--u))',
            color: '#F5EFE4',
            marginTop: 'calc(5.06 * var(--u))',
          }}
        >
          {guestName}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.36, ease: 'easeOut' }}
          style={{
            fontFamily: '"Ebgaramond Regular", Georgia, serif',
            fontSize: 'calc(11.7 * var(--u))',
            letterSpacing: 'calc(2.808 * var(--u))',
            lineHeight: 'calc(17.55 * var(--u))',
            color: '#EE0B2F',
            textTransform: 'uppercase',
            marginTop: 'calc(13.5 * var(--u))',
          }}
        >
          {weddingData.cover.eyebrowSub}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.48, ease: 'easeOut' }}
          style={{
            marginTop: 'calc(10.13 * var(--u))',
            fontFamily: '"Binerka", Georgia, serif',
            fontSize: 'calc(48.36 * var(--u))',
            lineHeight: 'calc(52.23 * var(--u))',
            fontWeight: 400,
            color: '#F5EFE4',
          }}
        >
          <span className="block">{weddingData.groom.shortName}</span>
          <span className="block">
            <em
              style={{
                fontFamily: '"1FTV VIP Chetta Vissto", cursive',
                fontSize: 'calc(48.36 * var(--u))',
                fontStyle: 'italic',
                color: '#C87885',
                marginRight: 'calc(8 * var(--u))',
              }}
            >
              &amp;
            </em>
            {weddingData.bride.shortName}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.62, ease: 'easeOut' }}
          style={{
            fontFamily: '"Ebgaramond Regular", Georgia, serif',
            fontSize: 'calc(11.31 * var(--u))',
            letterSpacing: 'calc(2.94 * var(--u))',
            lineHeight: 'calc(16.97 * var(--u))',
            color: 'rgba(245, 239, 228, 0.7)',
            textTransform: 'uppercase',
            marginTop: 'calc(15.19 * var(--u))',
          }}
        >
          {weddingData.cover.dateLabel}
        </motion.p>

        <motion.button
          type="button"
          onClick={handleDismiss}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.78, ease: [0.22, 0.61, 0.36, 1] }}
          className="cursor-pointer self-center rounded-full border-0 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          style={{
            marginTop: 'calc(33.76 * var(--u))',
            padding: 'calc(14.35 * var(--u)) calc(32.45 * var(--u))',
            borderRadius: '999px',
            backgroundColor: '#7A2230',
            color: '#F5EFE4',
            fontFamily: '"Binerka", Georgia, serif',
            fontSize: 'calc(12.48 * var(--u))',
            letterSpacing: '2px',
            lineHeight: 'calc(18.72 * var(--u))',
            boxShadow: '0 calc(10.13 * var(--u)) calc(25.32 * var(--u)) rgba(0, 0, 0, 0.3)',
          }}
        >
          {weddingData.cover.ctaLabel}
        </motion.button>
      </div>
    </motion.div>
  );
};
