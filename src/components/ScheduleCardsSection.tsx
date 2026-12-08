import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

export const ScheduleCardsSection: React.FC = () => {
  const card1 = weddingData.events[0];
  const card2 = weddingData.events[1];
  const venueColumns = [
    { heading: 'TƯ GIA NHÀ TRAI', side: weddingData.groom },
    { heading: 'TƯ GIA NHÀ GÁI', side: weddingData.bride },
  ];

  return (
    <section
      aria-label="Lịch trình tiệc chung vui, lễ thành hôn và địa chỉ hai gia đình"
      className="relative flex w-full flex-col items-center bg-white text-white"
      style={{
        gap: 'calc(27 * var(--u))',
        paddingBottom: 'calc(40.6 * var(--u))',
      }}
    >
      {/* CARD 1: BỮA TIỆC CHUNG VUI */}
      <div
        className="relative bg-[#525530]"
        style={{
          width: 'calc(353.3 * var(--u))',
          height: 'calc(230 * var(--u))',
          borderRadius: 'calc(18.1395 * var(--u))',
        }}
      >
        <motion.h3
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute text-center font-bold uppercase text-white"
          style={{
            top: 'calc(17.6 * var(--u))',
            left: 'calc(-0.4 * var(--u))',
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
            left: 'calc(0.5 * var(--u))',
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
            left: 'calc(101.2 * var(--u))',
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
            left: 'calc(-0.1 * var(--u))',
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
            left: 'calc(0.5 * var(--u))',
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
            left: 'calc(0.5 * var(--u))',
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
      </div>

      {/* CARD 2: LỄ THÀNH HÔN */}
      <div
        className="relative bg-[#525530]"
        style={{
          width: 'calc(353.3 * var(--u))',
          height: 'calc(284.7 * var(--u))',
          borderRadius: 'calc(18.1395 * var(--u))',
        }}
      >
        <motion.h3
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute text-center font-bold uppercase text-white"
          style={{
            top: 'calc(20.1 * var(--u))',
            left: 'calc(-0.2 * var(--u))',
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
            top: 'calc(48.4 * var(--u))',
            left: 'calc(-0.2 * var(--u))',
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
            top: 'calc(85.1 * var(--u))',
            left: 'calc(101.7 * var(--u))',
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
            top: 'calc(132.8 * var(--u))',
            left: 'calc(-0.4 * var(--u))',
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
            top: 'calc(164.2 * var(--u))',
            left: 'calc(-0.4 * var(--u))',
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
            top: 'calc(193.7 * var(--u))',
            left: 'calc(-0.2 * var(--u))',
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

        <img
          src={weddingData.ornaments.songHy}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute select-none object-contain"
          style={{
            top: 'calc(229.1 * var(--u))',
            left: 'calc(133.5 * var(--u))',
            width: 'calc(86 * var(--u))',
            height: 'calc(48.6 * var(--u))',
            zIndex: 98,
          }}
        />
      </div>

      {/* CARD 3: ĐỊA ĐIỂM & BẢN ĐỒ HAI GIA ĐÌNH (NHÀ TRAI & NHÀ GÁI CHUNG 1 THẺ) */}
      <div
        className="relative bg-[#525530] text-center text-white"
        style={{
          width: 'calc(353.3 * var(--u))',
          borderRadius: 'calc(18.1395 * var(--u))',
          paddingTop: 'calc(18 * var(--u))',
          paddingBottom: 'calc(18 * var(--u))',
          paddingLeft: 'calc(8 * var(--u))',
          paddingRight: 'calc(8 * var(--u))',
        }}
      >
        <motion.h3
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold uppercase text-white"
          style={{
            marginBottom: 'calc(12 * var(--u))',
            fontFamily: '"Lora Regular", "Lora", Georgia, serif',
            fontSize: 'calc(14.82 * var(--u))',
            lineHeight: 'calc(22.23 * var(--u))',
          }}
        >
          ĐỊA ĐIỂM HAI GIA ĐÌNH
        </motion.h3>

        <div className="grid grid-cols-2 items-stretch divide-x divide-white/20">
          {venueColumns.map(({ heading, side }) => (
            <div
              key={heading}
              className="flex flex-col items-center justify-between text-center"
              style={{
                paddingLeft: 'calc(8 * var(--u))',
                paddingRight: 'calc(8 * var(--u))',
              }}
            >
              <div className="w-full">
                <p
                  className="font-bold uppercase text-white"
                  style={{
                    fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                    fontSize: 'calc(12 * var(--u))',
                    lineHeight: 'calc(17 * var(--u))',
                  }}
                >
                  {heading}
                </p>

                <p
                  className="flex items-center justify-center whitespace-pre-line text-white/95"
                  style={{
                    marginTop: 'calc(4 * var(--u))',
                    minHeight: 'calc(30 * var(--u))',
                    fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                    fontSize: 'calc(10 * var(--u))',
                    lineHeight: 'calc(14 * var(--u))',
                    fontWeight: 400,
                  }}
                >
                  {side.address.replace(', Tỉnh ', ',\nTỉnh ')}
                </p>
              </div>

              <div
                className="w-full overflow-hidden bg-[#E5EFE0]"
                style={{
                  marginTop: 'calc(8 * var(--u))',
                  height: 'calc(86 * var(--u))',
                  borderRadius: 'calc(4 * var(--u))',
                }}
              >
                <iframe
                  title={`Bản đồ ${heading}`}
                  src={side.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>

              <a
                href={side.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 text-white transition hover:bg-white/20"
                style={{
                  marginTop: 'calc(9 * var(--u))',
                  padding: 'calc(3.5 * var(--u)) calc(10 * var(--u))',
                  fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                  fontSize: 'calc(10 * var(--u))',
                  lineHeight: 'calc(14 * var(--u))',
                }}
              >
                Mở bản đồ ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
