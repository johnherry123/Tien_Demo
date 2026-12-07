import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

export const ScheduleCardsSection: React.FC = () => {
  const card1 = weddingData.events[0];
  const card2 = weddingData.events[1];

  return (
    <section
      aria-label="Lịch trình tiệc chung vui, lễ thành hôn và địa chỉ hai gia đình"
      className="relative w-full bg-white text-white"
      style={{ height: 'calc(890.6 * var(--u))' }}
    >
      {/* CARD 1: BỮA TIỆC CHUNG VUI (y: 2223.1 -> local top: 0) */}
      <div
        className="absolute bg-[#525530]"
        style={{
          top: 0,
          left: 'calc(18.5 * var(--u))',
          width: 'calc(353.3 * var(--u))',
          height: 'calc(307.3 * var(--u))',
          borderRadius: 'calc(18.1395 * var(--u))',
          zIndex: 0,
        }}
      />

      <motion.h3
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center font-bold uppercase text-white"
        style={{
          top: 'calc(17.6 * var(--u))',
          left: 'calc(18.1 * var(--u))',
          width: 'calc(352.3 * var(--u))',
          zIndex: 14,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(14.82 * var(--u))',
          lineHeight: 'calc(22.23 * var(--u))',
        }}
      >
        {card1.title}
      </motion.h3>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }}
        className="absolute text-center uppercase text-white"
        style={{
          top: 'calc(43.8 * var(--u))',
          left: 'calc(19 * var(--u))',
          width: 'calc(352.2 * var(--u))',
          zIndex: 4,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {card1.timeLine}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute flex items-center justify-center text-center font-bold uppercase text-white"
        style={{
          top: 'calc(81.8 * var(--u))',
          left: 'calc(119.7 * var(--u))',
          width: 'calc(150.2 * var(--u))',
          height: 'calc(37.1 * var(--u))',
          zIndex: 38,
          borderTop: '1px solid #ffffff',
          borderBottom: '1px solid #ffffff',
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(23.4 * var(--u))',
          lineHeight: 'calc(35.1 * var(--u))',
        }}
      >
        {card1.dateDisplay}
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-white"
        style={{
          top: 'calc(126 * var(--u))',
          left: 'calc(18.4 * var(--u))',
          width: 'calc(352 * var(--u))',
          zIndex: 29,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {card1.lunarDate}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center font-bold uppercase text-white"
        style={{
          top: 'calc(164.7 * var(--u))',
          left: 'calc(19 * var(--u))',
          width: 'calc(353.1 * var(--u))',
          zIndex: 44,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(14.82 * var(--u))',
          lineHeight: 'calc(22.23 * var(--u))',
        }}
      >
        {card1.venueHeading}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-white"
        style={{
          top: 'calc(191.6 * var(--u))',
          left: 'calc(19 * var(--u))',
          width: 'calc(352.5 * var(--u))',
          zIndex: 6,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {card1.address}
      </motion.p>

      {/* Google Maps Embedded Box (top: 2443.9 - 2223.1 = 220.8) */}
      {card1.mapEmbedUrl && (
        <div
          className="absolute overflow-hidden bg-[#E5EFE0]"
          style={{
            top: 'calc(220.8 * var(--u))',
            left: 'calc(108.8 * var(--u))',
            width: 'calc(172.4 * var(--u))',
            height: 'calc(80.8 * var(--u))',
            zIndex: 97,
          }}
        >
          <iframe
            title={`Bản đồ ${card1.venueHeading}`}
            src={card1.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      )}

      {/* CARD 2: LỄ THÀNH HÔN (y: 2557.4 -> local top: 334.3) */}
      <div
        className="absolute bg-[#525530]"
        style={{
          top: 'calc(334.3 * var(--u))',
          left: 'calc(18.5 * var(--u))',
          width: 'calc(353.3 * var(--u))',
          height: 'calc(284.7 * var(--u))',
          borderRadius: 'calc(18.1395 * var(--u))',
          zIndex: 0,
        }}
      />

      <motion.h3
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center font-bold uppercase text-white"
        style={{
          top: 'calc(354.4 * var(--u))',
          left: 'calc(18.3 * var(--u))',
          width: 'calc(353.3 * var(--u))',
          zIndex: 23,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(14.82 * var(--u))',
          lineHeight: 'calc(22.23 * var(--u))',
        }}
      >
        {card2.title}
      </motion.h3>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.05, ease: 'easeOut' }}
        className="absolute text-center uppercase text-white"
        style={{
          top: 'calc(382.7 * var(--u))',
          left: 'calc(18.3 * var(--u))',
          width: 'calc(353.1 * var(--u))',
          zIndex: 21,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {card2.timeLine}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute flex items-center justify-center text-center font-bold uppercase text-white"
        style={{
          top: 'calc(419.4 * var(--u))',
          left: 'calc(120.2 * var(--u))',
          width: 'calc(149.8 * var(--u))',
          height: 'calc(37.1 * var(--u))',
          zIndex: 41,
          borderTop: '1px solid #ffffff',
          borderBottom: '1px solid #ffffff',
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(23.4 * var(--u))',
          lineHeight: 'calc(35.1 * var(--u))',
        }}
      >
        {card2.dateDisplay}
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-white"
        style={{
          top: 'calc(467.1 * var(--u))',
          left: 'calc(18.1 * var(--u))',
          width: 'calc(353.1 * var(--u))',
          zIndex: 31,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(12.48 * var(--u))',
          lineHeight: 'calc(18.72 * var(--u))',
          fontWeight: 400,
        }}
      >
        {card2.lunarDate}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center font-bold uppercase text-white"
        style={{
          top: 'calc(498.5 * var(--u))',
          left: 'calc(18.1 * var(--u))',
          width: 'calc(353.3 * var(--u))',
          zIndex: 36,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(14.82 * var(--u))',
          lineHeight: 'calc(22.23 * var(--u))',
        }}
      >
        {card2.venueHeading}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-white"
        style={{
          top: 'calc(528 * var(--u))',
          left: 'calc(18.3 * var(--u))',
          width: 'calc(352.2 * var(--u))',
          zIndex: 34,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(10.92 * var(--u))',
          lineHeight: 'calc(16.38 * var(--u))',
          fontWeight: 400,
        }}
      >
        {card2.address}
      </motion.p>

      {/* Song Hy Crest (y: 2786.5 - 2223.1 = 563.4) */}
      <img
        src={weddingData.ornaments.songHy}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute select-none object-contain"
        style={{
          top: 'calc(563.4 * var(--u))',
          left: 'calc(152 * var(--u))',
          width: 'calc(86 * var(--u))',
          height: 'calc(48.6 * var(--u))',
          zIndex: 98,
        }}
      />

      {/* CARD 3: ĐỊA CHỈ TƯ GIA NHÀ GÁI (top: 646.0, keeping 27.0u card gap & 40.6u bottom gap) */}
      <div
        className="absolute flex flex-col items-center bg-[#525530] text-center text-white"
        style={{
          top: 'calc(646 * var(--u))',
          left: 'calc(18.5 * var(--u))',
          width: 'calc(353.3 * var(--u))',
          height: 'calc(204 * var(--u))',
          borderRadius: 'calc(18.1395 * var(--u))',
          paddingTop: 'calc(16 * var(--u))',
          paddingBottom: 'calc(16 * var(--u))',
          paddingLeft: 'calc(14 * var(--u))',
          paddingRight: 'calc(14 * var(--u))',
          zIndex: 10,
        }}
      >
        <motion.h3
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold uppercase text-white"
          style={{
            fontFamily: '"Lora Regular", "Lora", Georgia, serif',
            fontSize: 'calc(14.82 * var(--u))',
            lineHeight: 'calc(22.23 * var(--u))',
          }}
        >
          TƯ GIA NHÀ GÁI
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-white"
          style={{
            marginTop: 'calc(5 * var(--u))',
            fontFamily: '"Lora Regular", "Lora", Georgia, serif',
            fontSize: 'calc(12.48 * var(--u))',
            lineHeight: 'calc(18.72 * var(--u))',
            fontWeight: 400,
          }}
        >
          {weddingData.bride.address.replace(/,\s*/g, ' - ')}
        </motion.p>

        <div
          className="overflow-hidden bg-[#E5EFE0]"
          style={{
            marginTop: 'calc(10 * var(--u))',
            width: 'calc(172.4 * var(--u))',
            height: 'calc(80.8 * var(--u))',
            borderRadius: 'calc(4 * var(--u))',
          }}
        >
          <iframe
            title="Bản đồ Tư Gia Nhà Gái"
            src={weddingData.bride.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>

        <a
          href={weddingData.bride.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 text-white transition hover:bg-white/20"
          style={{
            marginTop: 'calc(10 * var(--u))',
            padding: 'calc(3.5 * var(--u)) calc(12 * var(--u))',
            fontFamily: '"Lora Regular", "Lora", Georgia, serif',
            fontSize: 'calc(10.5 * var(--u))',
            lineHeight: 'calc(15 * var(--u))',
          }}
        >
          Mở Google Maps Nhà Gái ↗
        </a>
      </div>
    </section>
  );
};
