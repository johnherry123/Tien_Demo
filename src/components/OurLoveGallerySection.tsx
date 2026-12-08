import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

interface OurLoveGallerySectionProps {
  onOpenPhoto?: (src: string) => void;
}

export const OurLoveGallerySection: React.FC<OurLoveGallerySectionProps> = ({ onOpenPhoto }) => {
  return (
    <section
      aria-label="Our Love — Thư viện ảnh cưới"
      className="relative w-full bg-white"
      style={{ height: 'calc(880.9 * var(--u))' }}
    >
      {/* Banner Photo (y: 2882.7 -> local top: 0) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.ourLove.bannerImage)}
        aria-label="Phóng to ảnh Our Love"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="group absolute cursor-pointer overflow-hidden p-0"
        style={{
          top: 0,
          left: 'calc(10.7 * var(--u))',
          width: 'calc(368.2 * var(--u))',
          height: 'calc(387.8 * var(--u))',
          zIndex: 0,
        }}
      >
        <img
          src={weddingData.ourLove.bannerImage}
          alt="Minh Tiến và Lan Hương — Our Love"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {/* Feathered White-Mist Bottom Gradient So Dress Blends Cleanly Under Editorial Title */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0"
          style={{
            height: '32%',
            background:
              'linear-gradient(to top, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.68) 46%, rgba(255, 255, 255, 0) 100%)',
          }}
        />
      </motion.button>

      {/* "OUR LOVE" Editorial Heading */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 flex flex-col items-center text-center"
        style={{
          top: 'calc(336 * var(--u))',
          zIndex: 25,
        }}
      >
        <p
          className="uppercase text-[#525530]"
          style={{
            fontFamily: '"Binerka", "Ebgaramond Regular", Georgia, serif',
            fontSize: 'calc(38 * var(--u))',
            lineHeight: 'calc(44 * var(--u))',
            letterSpacing: '0.18em',
            fontWeight: 400,
          }}
        >
          OUR LOVE
        </p>
        <div
          aria-hidden="true"
          className="flex items-center justify-center"
          style={{ marginTop: 'calc(6 * var(--u))', gap: 'calc(8 * var(--u))' }}
        >
          <span
            className="block bg-[#B79367]/65"
            style={{ width: 'calc(42 * var(--u))', height: '1px' }}
          />
          <span
            className="block rotate-45 bg-[#B79367]"
            style={{ width: 'calc(4 * var(--u))', height: 'calc(4 * var(--u))' }}
          />
          <span
            className="block bg-[#B79367]/65"
            style={{ width: 'calc(42 * var(--u))', height: '1px' }}
          />
        </div>
      </motion.div>

      {/* Triptych Center Raised Photo (y: 3316 -> local top: 433.3) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.ourLove.triptych.center)}
        aria-label="Phóng to ảnh cưới trung tâm"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="group absolute cursor-pointer overflow-hidden p-0"
        style={{
          top: 'calc(433.3 * var(--u))',
          left: 'calc(138 * var(--u))',
          width: 'calc(109.2 * var(--u))',
          height: 'calc(158.3 * var(--u))',
          zIndex: 85,
          boxShadow: 'rgba(0, 0, 0, 0.25) 0px calc(2 * var(--u)) calc(8 * var(--u)) 0px',
        }}
      >
        <img
          src={weddingData.ourLove.triptych.center}
          alt="Minh Tiến và Lan Hương — Vest trắng"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </motion.button>

      {/* Triptych Left Photo (y: 3395.2 -> local top: 512.5) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.ourLove.triptych.left)}
        aria-label="Phóng to ảnh cưới trái"
        initial={{ opacity: 0, x: -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="group absolute cursor-pointer overflow-hidden p-0"
        style={{
          top: 'calc(512.5 * var(--u))',
          left: 'calc(10.4 * var(--u))',
          width: 'calc(109.2 * var(--u))',
          height: 'calc(158.3 * var(--u))',
          zIndex: 84,
          boxShadow: 'rgba(0, 0, 0, 0.25) 0px calc(2 * var(--u)) calc(8 * var(--u)) 0px',
        }}
      >
        <img
          src={weddingData.ourLove.triptych.left}
          alt="Minh Tiến và Lan Hương — Rèm lụa trắng"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </motion.button>

      {/* Triptych Right Sunglasses Photo (y: 3403 -> local top: 520.3) */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.ourLove.triptych.right)}
        aria-label="Phóng to ảnh cưới phải"
        initial={{ opacity: 0, x: 14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="group absolute cursor-pointer overflow-hidden p-0"
        style={{
          top: 'calc(520.3 * var(--u))',
          left: 'calc(265.8 * var(--u))',
          width: 'calc(109.2 * var(--u))',
          height: 'calc(158.3 * var(--u))',
          zIndex: 86,
          boxShadow: 'rgba(0, 0, 0, 0.25) 0px calc(2 * var(--u)) calc(8 * var(--u)) 0px',
        }}
      >
        <img
          src={weddingData.ourLove.triptych.right}
          alt="Minh Tiến và Lan Hương — Kính mát"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </motion.button>

      {/* Story Quote (y: 3599 -> local top: 716.3) */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-[#000624]"
        style={{
          top: 'calc(716.3 * var(--u))',
          left: 'calc(7.7 * var(--u))',
          width: 'calc(372.2 * var(--u))',
          zIndex: 20,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.ourLove.quote}
      </motion.p>

      {/* Vertical Olive Divider Line (y: 3724.2 -> local top: 841.5, reaches y=3803.7 across Calendar top) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bg-[#525530]"
        style={{
          top: 'calc(841.5 * var(--u))',
          left: 'calc(189.2 * var(--u))',
          width: 'calc(1.5 * var(--u))',
          height: 'calc(79.5 * var(--u))',
          zIndex: 88,
        }}
      />
    </section>
  );
};
