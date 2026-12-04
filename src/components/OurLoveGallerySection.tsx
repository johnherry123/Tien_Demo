import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface OurLoveGallerySectionProps {
  onOpenPhoto?: (src: string) => void;
}

export const OurLoveGallerySection: React.FC<OurLoveGallerySectionProps> = ({ onOpenPhoto }) => {
  const [leftImg, centerImg, rightImg] = weddingData.ourLove.triptych;

  return (
    <section
      aria-label="Khoảnh khắc Our Love và bộ ba ảnh kỷ niệm"
      className="bg-white px-2 pb-8 pt-2 sm:px-4"
    >
      <div className="mx-auto max-w-[480px]">
        {/* Full-Width "OUR LOVE" Feature Photo */}
        <button
          type="button"
          onClick={() => onOpenPhoto?.(weddingData.ourLove.bannerImage)}
          aria-label="Phóng to ảnh Our Love"
          className="group relative block w-full cursor-pointer overflow-hidden rounded-sm shadow-[0_12px_32px_-12px_rgba(0,0,0,0.16)]"
        >
          <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#F5EFE6]">
            <img
              src={weddingData.ourLove.bannerImage}
              alt="Minh Tiến và Lan Hương — Our Love"
              loading="lazy"
              className={`h-full w-full object-cover ${weddingData.ourLove.bannerFocalPoint} transition-transform duration-700 group-hover:scale-[1.03]`}
            />
          </div>
          {/* Soft ivory-white scrim at bottom for crisp #000624 "OUR LOVE" display text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/95 via-white/55 to-transparent"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-display text-[2.55rem] font-normal uppercase tracking-[0.18em] text-[#000624] sm:text-[3.05rem]"
          >
            OUR LOVE
          </motion.p>
        </button>

        {/* Staggered 3-Photo Triptych (Tap any photo to open Lightbox) */}
        <div className="mt-8 grid grid-cols-3 items-start gap-2.5 px-1 sm:mt-10 sm:gap-3.5 sm:px-2">
          {/* Left Photo */}
          <motion.button
            type="button"
            onClick={() => onOpenPhoto?.(leftImg)}
            aria-label="Phóng to ảnh cưới 1"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group mt-7 cursor-pointer border-[4px] border-white bg-white shadow-[0_6px_18px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:scale-[1.03] sm:mt-9"
          >
            <div className="aspect-[2/3] w-full overflow-hidden bg-[#F5EFE6]">
              <img
                src={leftImg}
                alt="Minh Tiến và Lan Hương — Khoảnh khắc 1"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.button>

          {/* Center Raised Photo */}
          <motion.button
            type="button"
            onClick={() => onOpenPhoto?.(centerImg)}
            aria-label="Phóng to ảnh cưới 2"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group cursor-pointer border-[4px] border-white bg-white shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:scale-[1.03]"
          >
            <div className="aspect-[2/3] w-full overflow-hidden bg-[#F5EFE6]">
              <img
                src={centerImg}
                alt="Minh Tiến và Lan Hương — Khoảnh khắc 2"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.button>

          {/* Right Photo */}
          <motion.button
            type="button"
            onClick={() => onOpenPhoto?.(rightImg)}
            aria-label="Phóng to ảnh cưới 3"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="group mt-7 cursor-pointer border-[4px] border-white bg-white shadow-[0_6px_18px_rgba(0,0,0,0.16)] transition-transform duration-300 hover:scale-[1.03] sm:mt-9"
          >
            <div className="aspect-[2/3] w-full overflow-hidden bg-[#F5EFE6]">
              <img
                src={rightImg}
                alt="Minh Tiến và Lan Hương — Khoảnh khắc 3"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.button>
        </div>

        {/* Poetic Quote */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-[360px] px-3 text-center font-serif text-[13px] leading-[1.75] text-[#000624] sm:text-sm"
        >
          {weddingData.ourLove.quote}
        </motion.p>

        {/* Vertical Olive Divider Line */}
        <div
          aria-hidden="true"
          className="mx-auto mt-8 h-16 w-[1.5px] bg-[#525530]/80"
        />
      </div>
    </section>
  );
};
