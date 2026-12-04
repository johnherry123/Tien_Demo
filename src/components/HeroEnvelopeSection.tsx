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
      className="relative w-full bg-white"
      style={{ height: 'calc(653 * var(--u))' }}
    >
      {/* Layer z: 0 — Olive Envelope Back Pocket */}
      <motion.img
        src={weddingData.ornaments.envelopeBack}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(120.6 * var(--u))',
          left: 'calc(40.8 * var(--u))',
          width: 'calc(308.1 * var(--u))',
          height: 'calc(390 * var(--u))',
          zIndex: 0,
        }}
      />

      {/* Layer z: 1 — Framed Main Couple Studio Portrait */}
      <motion.button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.hero.image)}
        aria-label="Phóng to ảnh cưới chính của Minh Tiến và Lan Hương"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="group absolute cursor-pointer overflow-hidden bg-white p-0 text-left"
        style={{
          top: 'calc(77.5 * var(--u))',
          left: 'calc(47.2 * var(--u))',
          width: 'calc(287.3 * var(--u))',
          height: 'calc(285 * var(--u))',
          zIndex: 1,
          border: 'calc(7 * var(--u)) solid #ffffff',
          boxShadow: 'rgba(0, 0, 0, 0.25) 0px calc(2 * var(--u)) calc(8 * var(--u)) 0px',
        }}
      >
        <img
          src={weddingData.hero.image}
          alt="Nguyễn Minh Tiến và Phạm Lan Hương"
          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </motion.button>

      {/* Layer z: 66 — Front Olive V-Cut Envelope Pocket */}
      <motion.img
        src={weddingData.ornaments.envelopeFrontV}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(278.9 * var(--u))',
          left: 'calc(47.4 * var(--u))',
          width: 'calc(287.1 * var(--u))',
          height: 'calc(220.9 * var(--u))',
          zIndex: 66,
        }}
      />

      {/* Layer z: 67 — Calla Lily Vertical Stem */}
      <motion.img
        src={weddingData.ornaments.callaStem}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(72.5 * var(--u))',
          left: 'calc(292 * var(--u))',
          width: 'calc(81.9 * var(--u))',
          height: 'calc(227 * var(--u))',
          zIndex: 67,
        }}
      />

      {/* Layer z: 68 — Right Cream Rose & Hydrangea Spray */}
      <motion.img
        src={weddingData.ornaments.floralRight}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(213.1 * var(--u))',
          left: 'calc(263 * var(--u))',
          width: 'calc(127.1 * var(--u))',
          height: 'calc(167.7 * var(--u))',
          zIndex: 68,
        }}
      />

      {/* Layer z: 73 — Gold Wax Seal at Center Vertex */}
      <motion.img
        src={weddingData.ornaments.waxSeal}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(354.6 * var(--u))',
          left: 'calc(167.8 * var(--u))',
          width: 'calc(54.6 * var(--u))',
          height: 'calc(54.6 * var(--u))',
          zIndex: 73,
        }}
      />

      {/* Layer z: 70 — Bottom-Left Cream Rose & Hydrangea Bouquet */}
      <motion.img
        src={weddingData.ornaments.floralLeft}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(410.4 * var(--u))',
          left: 0,
          width: 'calc(163 * var(--u))',
          height: 'calc(174.7 * var(--u))',
          zIndex: 70,
        }}
      />

      {/* Layer z: 69 — Scalloped Vintage Cream Medallion */}
      <motion.img
        src={weddingData.ornaments.medallion}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(399.1 * var(--u))',
          left: 'calc(213.1 * var(--u))',
          width: 'calc(177 * var(--u))',
          height: 'calc(240.2 * var(--u))',
          zIndex: 69,
        }}
      />

      {/* Layer z: 96 — Medallion Calligraphy Couple Names (BucThu) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute flex flex-col items-center justify-center text-center text-[#000624]"
        style={{
          top: 'calc(439.5 * var(--u))',
          left: 'calc(212.9 * var(--u))',
          width: 'calc(177 * var(--u))',
          height: 'calc(136.5 * var(--u))',
          zIndex: 96,
          fontFamily: '"BucThu", cursive',
          fontSize: 'calc(27.3 * var(--u))',
          lineHeight: 'calc(27.3 * var(--u))',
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
