import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

// December 2026 starts on Tuesday (index 1 of 7 columns: null, 1..31)
const DEC_2026_DAYS: Array<number | null> = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, null, null, null,
];

export const CalendarSaveDateSection: React.FC = () => {
  return (
    <section
      aria-label="Lịch ngày cưới tháng 12 năm 2026"
      className="relative w-full bg-white"
      style={{ height: 'calc(526.4 * var(--u))' }}
    >
      {/* Tilted Calla Stem Behind Wax Seal (y: 3763.6 -> local top: 0, rotate 31deg) */}
      <motion.img
        src={weddingData.ornaments.callaStem}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 0,
          left: 'calc(168 * var(--u))',
          width: 'calc(120.8 * var(--u))',
          height: 'calc(143.5 * var(--u))',
          zIndex: 0,
          transform: 'rotate(31deg)',
        }}
      />

      {/* Main Olive Calendar Card (y: 3862.4 -> local top: 98.8) */}
      <div
        className="absolute bg-[#525530]"
        style={{
          top: 'calc(98.8 * var(--u))',
          left: 'calc(49.8 * var(--u))',
          width: 'calc(290.3 * var(--u))',
          height: 'calc(369.9 * var(--u))',
          borderRadius: 'calc(18.1395 * var(--u))',
          zIndex: 0,
        }}
      />

      {/* Top-Left Floral Spray (y: 3830.1 -> local top: 66.5) */}
      <motion.img
        src={weddingData.ornaments.floralRight}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(66.5 * var(--u))',
          left: 'calc(16.2 * var(--u))',
          width: 'calc(90.5 * var(--u))',
          height: 'calc(117.8 * var(--u))',
          zIndex: 94,
        }}
      />

      {/* Gold Wax Seal at Top Center (y: 3843.9 -> local top: 80.3) */}
      <motion.img
        src={weddingData.ornaments.waxSeal}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.08, ease: 'easeOut' }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(80.3 * var(--u))',
          left: 'calc(167.9 * var(--u))',
          width: 'calc(54.6 * var(--u))',
          height: 'calc(54.6 * var(--u))',
          zIndex: 93,
        }}
      />

      {/* Calendar Heading (y: 3915.7 -> local top: 152.1) */}
      <motion.p
        initial={{ opacity: 0, x: 14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 text-center uppercase text-white"
        style={{
          top: 'calc(152.1 * var(--u))',
          zIndex: 8,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(14.82 * var(--u))',
          lineHeight: 'calc(22.23 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.calendar.titleLine1}
        <br />
        {weddingData.calendar.titleLine2}
      </motion.p>

      {/* "December" BucThu Header (y: 3984.3 -> local top: 220.7) */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="absolute text-center text-white"
        style={{
          top: 'calc(220.7 * var(--u))',
          left: 'calc(49.8 * var(--u))',
          width: 'calc(290.3 * var(--u))',
          height: 'calc(49.6 * var(--u))',
          zIndex: 26,
          fontFamily: '"BucThu", cursive',
          fontSize: 'calc(41.34 * var(--u))',
          lineHeight: 'calc(49.608 * var(--u))',
          fontWeight: 400,
        }}
      >
        {weddingData.calendar.monthName}
      </motion.p>

      {/* Calendar Days Grid (y: 4042.8 -> local top: 279.2) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
        className="absolute grid grid-cols-7 items-center text-center text-white"
        style={{
          top: 'calc(279.2 * var(--u))',
          left: 'calc(56 * var(--u))',
          width: 'calc(278.6 * var(--u))',
          height: 'calc(164.5 * var(--u))',
          zIndex: 74,
          fontFamily: '"Lora Regular", "Lora", Georgia, serif',
          fontSize: 'calc(13.26 * var(--u))',
          fontWeight: 400,
        }}
      >
        {DEC_2026_DAYS.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} aria-hidden="true" />;
          }
          const isWedding = day === weddingData.calendar.weddingDay;
          return (
            <div key={day} className="relative flex items-center justify-center">
              {isWedding && (
                <img
                  src={weddingData.ornaments.calenHeart}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute select-none object-contain"
                  style={{
                    width: 'calc(41.8 * var(--u))',
                    height: 'calc(24.7 * var(--u))',
                  }}
                />
              )}
              <span className="relative z-10">{day}</span>
            </div>
          );
        })}
      </motion.div>

      {/* Bottom-Right Floral Spray (nudged 6u outward so day 27 stays crisp and unobstructed) */}
      <motion.img
        src={weddingData.ornaments.floralCalendarBr}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute select-none object-cover"
        style={{
          top: 'calc(401 * var(--u))',
          left: 'calc(294 * var(--u))',
          width: 'calc(85.8 * var(--u))',
          height: 'calc(131.8 * var(--u))',
          zIndex: 95,
        }}
      />
    </section>
  );
};
