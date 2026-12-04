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
      className="fixed inset-0 z-50 overflow-hidden bg-[#241B17]"
      style={{ pointerEvents: isClosing ? 'none' : 'auto' }}
    >
      {/* Mobile (< md): Full-Bleed Portrait Photo with Soft Vignette */}
      <div className="absolute inset-0 md:hidden">
        <img
          src={weddingData.cover.image}
          alt="Nguyễn Minh Tiến và Phạm Lan Hương"
          className={`cover-ken-burns h-full w-full object-cover ${weddingData.cover.focalPoint}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20, 14, 12, 0.04) 22%, rgba(20, 14, 12, 0.58) 54%, rgba(20, 14, 12, 0.94) 100%)',
          }}
        />
      </div>

      {/* Desktop (md+): Subtle Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(122, 34, 48, 0.22) 0%, rgba(36, 27, 23, 0.96) 55%, #19120F 100%)',
        }}
      />

      {/* Responsive Content Container */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-5xl flex-col justify-end px-6 pb-[max(2.25rem,env(safe-area-inset-bottom))] pt-10 sm:px-10 md:grid md:grid-cols-12 md:items-center md:gap-10 md:py-10">
        {/* Invitation Copy + CTA */}
        <div className="md:col-span-6 md:pl-4">
          <div className="mb-7 text-left md:mb-9">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mb-1.5 font-serif text-xs font-medium uppercase tracking-[0.26em] text-[#F2BEC7]"
            >
              {weddingData.cover.eyebrowTop}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 font-serif text-2xl font-medium text-[#F7F1E6] sm:text-3xl"
            >
              {guestName}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mb-2 font-serif text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2BEC7]"
            >
              {weddingData.cover.eyebrowSub}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[3rem] font-normal leading-[1.08] text-[#F7F1E6] sm:text-[3.6rem] lg:text-[4rem]"
            >
              <span className="block">{weddingData.groom.shortName}</span>
              <span className="block">
                <span className="font-script-fine mr-4 text-[3.3rem] leading-none text-[#DF94A1] sm:text-[3.85rem]">
                  &amp;
                </span>
                <span>{weddingData.bride.shortName}</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 font-serif text-[13px] uppercase tracking-[0.24em] text-[#F7F1E6]/85"
            >
              {weddingData.cover.dateLabel}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center md:justify-start"
          >
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-[48px] min-w-[210px] cursor-pointer rounded-full border border-[#F2BEC7]/35 bg-[#7A2230] px-10 py-3.5 font-serif text-[13.5px] font-medium uppercase tracking-[0.24em] text-[#F7F1E6] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#8E2839] active:scale-[0.99]"
            >
              {weddingData.cover.ctaLabel}
            </button>
          </motion.div>
        </div>

        {/* Desktop (md+): Framed Full Couple Portrait (Zero Cropping, Zero Text Overlap) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden justify-center md:col-span-6 md:flex"
        >
          <div className="relative h-[78dvh] max-h-[620px] aspect-[2/3] overflow-hidden rounded-[26px] border border-[#F2BEC7]/25 bg-[#2A211C] p-2 shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
            <img
              src={weddingData.cover.image}
              alt="Nguyễn Minh Tiến và Phạm Lan Hương"
              className="cover-ken-burns h-full w-full rounded-[20px] object-cover object-[50%_14%]"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
