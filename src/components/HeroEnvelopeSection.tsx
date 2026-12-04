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
      <div className="relative mx-auto max-w-[385px]">
        {/* Photorealistic Moss-Olive Stationery Envelope Stack */}
        <div className="relative mx-auto w-[87%] pt-1">
          {/* Layer 0: Textured Olive Envelope Open Back Flap + Matching Textured Inner Pocket Liner */}
          <div className="relative z-0 w-full select-none">
            <img
              src={weddingData.ornaments.envelopeFlap}
              alt=""
              aria-hidden="true"
              className="pointer-events-none block w-full object-contain drop-shadow-[0_6px_14px_rgba(40,43,20,0.14)]"
            />
            <img
              src={weddingData.ornaments.envelopeLiner}
              alt=""
              aria-hidden="true"
              className="pointer-events-none -mt-px block h-24 w-full object-cover sm:h-28"
            />
          </div>

          {/* Layer 1: Framed Studio Couple Portrait Emerging From Inside Envelope */}
          <motion.button
            type="button"
            onClick={() => onOpenPhoto?.(weddingData.hero.image)}
            aria-label="Phóng to ảnh cưới chính của Minh Tiến và Lan Hương"
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group relative z-10 mx-auto -mt-[64%] block w-[82%] cursor-pointer border-[7px] border-white bg-white shadow-[0_12px_28px_rgba(24,26,10,0.26)] transition-transform duration-500 hover:scale-[1.01]"
          >
            <div className="aspect-[4/4.35] w-full overflow-hidden bg-[#F5EFE6]">
              <img
                src={weddingData.hero.image}
                alt="Nguyễn Minh Tiến và Phạm Lan Hương"
                className={`h-full w-full object-cover ${weddingData.hero.focalPoint} transition-transform duration-700 group-hover:scale-[1.03]`}
              />
            </div>
          </motion.button>

          {/* Layer 2: Textured Olive Cotton Envelope Front Pocket with Stamped Gold Wax Seal */}
          <div className="relative z-20 -mt-[37%] w-full select-none">
            <img
              src={weddingData.ornaments.envelopeFront}
              alt=""
              aria-hidden="true"
              className="pointer-events-none block w-full object-contain drop-shadow-[0_14px_22px_rgba(32,34,15,0.34)]"
            />
          </div>

          {/* Layer 3a: Right Botanical Calla Lilies & Cream Roses Spray */}
          <motion.img
            src={weddingData.ornaments.floralCalla}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -right-7 top-[9%] z-30 w-[43%] select-none drop-shadow-[0_10px_18px_rgba(24,28,12,0.22)] sm:-right-8"
          />

          {/* Layer 3b: Bottom-Left Soft Cream Rose & Eucalyptus Bouquet Tucked Against Pocket Corner */}
          <motion.img
            src={weddingData.ornaments.floralRose}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -left-8 bottom-3 z-30 w-[45%] -rotate-6 select-none drop-shadow-[0_10px_18px_rgba(24,28,12,0.2)] sm:-left-9 sm:bottom-4"
          />

          {/* Layer 4: Scalloped Embossed Cream Stationery Medallion with Script Typography */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            whileInView={{ scale: 1, opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-40 -mt-[30%] ml-auto -mr-2 w-[62%] max-w-[220px] sm:-mr-3 sm:max-w-[232px]"
          >
            <div className="relative aspect-[620/822] w-full">
              <img
                src={weddingData.ornaments.medallion}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_14px_26px_rgba(32,34,15,0.24)]"
              />

              {/* Couple Names + Wedding Date Centered Inside Oval Embossed Frame */}
              <div className="relative z-10 flex h-full flex-col items-center justify-center px-[18%] py-[20%] text-center text-[#000624]">
                <p className="font-script text-[1.75rem] leading-[1.16] sm:text-[1.95rem]">
                  {weddingData.groom.shortName}
                </p>
                <p className="my-0.5 font-script-fine text-xl text-[#525530] sm:text-2xl">&amp;</p>
                <p className="font-script text-[1.75rem] leading-[1.16] sm:text-[1.95rem]">
                  {weddingData.bride.shortName}
                </p>
                <div className="mt-2.5 h-px w-11 bg-[#525530]/40" aria-hidden="true" />
                <p className="mt-2 font-serif text-[11px] font-semibold tracking-[0.2em] text-[#525530]">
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
