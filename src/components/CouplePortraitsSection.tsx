import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface CouplePortraitsSectionProps {
  onOpenPhoto?: (src: string) => void;
}

export const CouplePortraitsSection: React.FC<CouplePortraitsSectionProps> = ({
  onOpenPhoto,
}) => {
  return (
    <section
      aria-label="Chân dung cô dâu chú rể và lời nhắn yêu thương"
      className="bg-white px-4 pb-12 pt-2 sm:px-6"
    >
      <div className="mx-auto max-w-[460px]">
        {/* Staggered Two-Column Editorial Portraits */}
        <div className="grid grid-cols-2 items-start gap-3.5 sm:gap-5">
          {/* Left Column: Portrait + Chú rể MINH TIẾN below */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => onOpenPhoto?.(weddingData.couplePortraits.leftPhoto)}
              aria-label="Xem ảnh chú rể Minh Tiến và cô dâu Lan Hương"
              className="group w-full cursor-pointer border-[6px] border-white bg-white shadow-[0_6px_22px_rgba(0,0,0,0.14)] transition-transform duration-300 hover:scale-[1.015]"
            >
              <div className="aspect-[2/3] w-full overflow-hidden bg-[#F5EFE6]">
                <img
                  src={weddingData.couplePortraits.leftPhoto}
                  alt="Chú rể Nguyễn Minh Tiến"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </button>
            <div className="mt-3 text-center text-[#000624]">
              <p className="font-script text-[2.45rem] leading-[0.95] text-[#525530] sm:text-[2.75rem]">
                {weddingData.groom.role}
              </p>
              <p className="mt-1 font-serif text-[12.5px] font-medium uppercase tracking-[0.18em] sm:text-sm">
                {weddingData.groom.upperName}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Cô dâu LAN HƯƠNG above + staggered Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 flex flex-col items-center sm:mt-5"
          >
            <div className="mb-3 text-center text-[#000624]">
              <p className="font-script text-[2.45rem] leading-[0.95] text-[#525530] sm:text-[2.75rem]">
                {weddingData.bride.role}
              </p>
              <p className="mt-1 font-serif text-[12.5px] font-medium uppercase tracking-[0.18em] sm:text-sm">
                {weddingData.bride.upperName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenPhoto?.(weddingData.couplePortraits.rightPhoto)}
              aria-label="Xem ảnh cô dâu Lan Hương và chú rể Minh Tiến"
              className="group w-full cursor-pointer border-[6px] border-white bg-white shadow-[0_6px_22px_rgba(0,0,0,0.14)] transition-transform duration-300 hover:scale-[1.015]"
            >
              <div className="aspect-[2/3] w-full overflow-hidden bg-[#F5EFE6]">
                <img
                  src={weddingData.couplePortraits.rightPhoto}
                  alt="Cô dâu Phạm Lan Hương"
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Romantic Love Message */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-9 max-w-[380px] space-y-2.5 px-2 text-center font-serif text-[13px] leading-[1.75] text-[#000624] sm:text-sm"
        >
          <p>{weddingData.couplePortraits.quoteParagraph1}</p>
          <p>{weddingData.couplePortraits.quoteParagraph2}</p>
        </motion.div>
      </div>
    </section>
  );
};
