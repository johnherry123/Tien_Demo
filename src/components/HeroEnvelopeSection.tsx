import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface HeroEnvelopeSectionProps {
  onOpenPhoto?: (src: string) => void;
}

export const HeroEnvelopeSection: React.FC<HeroEnvelopeSectionProps> = ({ onOpenPhoto }) => {
  return (
    <section
      aria-label="Thiệp mở đầu phong bì hoa cưới Minh Tiến và Lan Hương"
      className="relative overflow-hidden bg-white px-4 pb-10 pt-5 sm:px-8 sm:pt-7"
    >
      <div className="relative mx-auto max-w-[390px]">
        {/* Open Olive V-Pocket Envelope Composition */}
        <div className="relative mx-auto w-[90%] pt-1">
          {/* Layer 1: Tall Framed Studio Wedding Portrait Showing Gown Flowing Into Pocket */}
          <motion.button
            type="button"
            onClick={() => onOpenPhoto?.(weddingData.hero.image)}
            aria-label="Phóng to ảnh cưới chính của Minh Tiến và Lan Hương"
            initial={{ y: 22, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group relative z-10 mx-auto block w-[82%] cursor-pointer border-[6px] border-white bg-white shadow-[0_12px_30px_rgba(24,26,10,0.2)] transition-transform duration-500 hover:scale-[1.01]"
          >
            <div className="aspect-[3/3.85] w-full overflow-hidden bg-[#F5EFE6]">
              <img
                src={weddingData.hero.image}
                alt="Nguyễn Minh Tiến và Phạm Lan Hương"
                className="h-full w-full scale-[1.12] object-cover object-[50%_26%] transition-transform duration-700 group-hover:scale-[1.15]"
              />
            </div>
          </motion.button>

          {/* Layer 2: Seamless Open V-Cut Olive Cotton Pocket Embracing Lower Portrait */}
          <div className="relative z-20 -mt-[56%] w-full select-none">
            <img
              src={weddingData.ornaments.envelopePocket}
              alt=""
              aria-hidden="true"
              className="pointer-events-none block w-full object-contain drop-shadow-[0_16px_26px_rgba(32,34,15,0.34)]"
            />

            {/* Layer 3: Sculpted Botanical Gold Wax Seal Pinned at Pocket V-Vertex */}
            <img
              src={weddingData.ornaments.waxSeal}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[30%] z-30 h-[62px] w-[62px] -translate-x-1/2 -translate-y-1/2 select-none object-contain drop-shadow-[0_8px_14px_rgba(24,20,6,0.42)] sm:h-[68px] sm:w-[68px]"
            />
          </div>

          {/* Layer 4a: Right Botanical Calla Lilies & Cream Roses Spray */}
          <motion.img
            src={weddingData.ornaments.floralCalla}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -right-8 top-[3%] z-30 w-[41%] select-none drop-shadow-[0_10px_18px_rgba(24,28,12,0.22)] sm:-right-9"
          />

          {/* Layer 4b: Bottom-Left Cream Rose & Eucalyptus Bouquet Resting Against Envelope Edge */}
          <motion.img
            src={weddingData.ornaments.floralRose}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -left-8 bottom-8 z-30 w-[44%] -rotate-6 select-none drop-shadow-[0_10px_18px_rgba(24,28,12,0.2)] sm:-left-9 sm:bottom-9"
          />

          {/* Layer 5: Scalloped Embossed Cream Stationery Medallion with Pinyon Script Names */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            whileInView={{ scale: 1, opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-40 -mt-[34%] ml-auto -mr-2 w-[62%] max-w-[222px] sm:-mr-3 sm:max-w-[232px]"
          >
            <div className="relative aspect-[620/822] w-full">
              <img
                src={weddingData.ornaments.medallion}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_14px_26px_rgba(32,34,15,0.24)]"
              />

              {/* Couple Names + Wedding Date Centered Inside Oval Embossed Frame */}
              <div className="relative z-10 flex h-full flex-col items-center justify-center px-[14%] py-[18%] text-center text-[#000624]">
                <p className="font-script text-[2.15rem] leading-[1.08] sm:text-[2.35rem]">
                  {weddingData.groom.shortName}
                </p>
                <p className="my-0.5 font-script-fine text-2xl leading-none text-[#525530] sm:text-[1.6rem]">
                  &amp;
                </p>
                <p className="font-script text-[2.15rem] leading-[1.08] sm:text-[2.35rem]">
                  {weddingData.bride.shortName}
                </p>
                <div className="mt-2 h-px w-10 bg-[#525530]/40" aria-hidden="true" />
                <p className="mt-1.5 font-serif text-[11.5px] font-medium tracking-[0.2em] text-[#525530]">
                  {weddingData.hero.dateDisplay}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
