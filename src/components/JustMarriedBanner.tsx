import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface JustMarriedBannerProps {
  onOpenPhoto?: (src: string) => void;
}

export const JustMarriedBanner: React.FC<JustMarriedBannerProps> = ({ onOpenPhoto }) => {
  return (
    <section aria-label="Just Married" className="bg-white px-2 pb-10 pt-2 sm:px-4">
      <button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.justMarriedBanner.image)}
        aria-label="Phóng to ảnh Just Married"
        className="group relative mx-auto block w-full max-w-[480px] cursor-pointer overflow-hidden rounded-sm shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)]"
      >
        <div className="aspect-[4/3.6] w-full overflow-hidden bg-[#F5EFE6]">
          <img
            src={weddingData.justMarriedBanner.image}
            alt="Minh Tiến và Lan Hương — Just Married"
            loading="lazy"
            className={`h-full w-full object-cover ${weddingData.justMarriedBanner.focalPoint} transition-transform duration-700 group-hover:scale-[1.03]`}
          />
        </div>

        {/* Soft bottom contrast scrim so white typography stays crisp over the white wedding dress */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1D1714]/70 via-[#1D1714]/28 to-transparent"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center px-4 text-center text-white">
          <motion.span
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="-mb-3 font-script-fine text-[4.1rem] leading-[0.9] drop-shadow-[0_2px_10px_rgba(0,0,0,0.38)] sm:text-[4.8rem]"
          >
            Just
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.7rem] font-normal uppercase leading-none tracking-[0.16em] drop-shadow-[0_3px_12px_rgba(0,0,0,0.42)] sm:text-[3.4rem]"
          >
            MARRIED
          </motion.span>
        </div>
      </button>
    </section>
  );
};
