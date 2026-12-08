import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import {
  BrideTimeVariant,
  getWeddingEvents,
  weddingData,
  WeddingEventItem,
} from '../data/weddingData';

const HEADER_ALIGN_CLASS: Record<WeddingEventItem['headerAlign'], string> = {
  right: 'justify-end',
  left: 'justify-start',
  center: 'justify-center',
};

const HEADER_BORDER_STYLE: Record<WeddingEventItem['headerAlign'], React.CSSProperties> = {
  right: {
    paddingLeft: 'calc(28 * var(--u))',
    paddingRight: 'calc(18.5 * var(--u))',
  },
  left: {
    paddingLeft: 'calc(18.5 * var(--u))',
    paddingRight: 'calc(28 * var(--u))',
  },
  center: {
    paddingLeft: 'calc(28 * var(--u))',
    paddingRight: 'calc(28 * var(--u))',
  },
};

interface ScheduleCardsSectionProps {
  brideVariant?: BrideTimeVariant;
}

export const ScheduleCardsSection: React.FC<ScheduleCardsSectionProps> = ({
  brideVariant = '1',
}) => {
  const events = useMemo(() => getWeddingEvents(brideVariant), [brideVariant]);

  return (
    <section
      aria-label="Lịch trình tiệc thân mật nhà gái, nhà trai và lễ thành hôn"
      className="relative flex w-full flex-col items-center bg-white"
      style={{
        gap: 'calc(26 * var(--u))',
        paddingBottom: 'calc(40.6 * var(--u))',
      }}
    >
      {events.map((item) => (
        <div key={item.id} className="flex w-full flex-col items-center">
          {/* Staggered Underlined Family / Ceremony Header */}
          <motion.div
            initial={{
              opacity: 0,
              x: item.headerAlign === 'right' ? 14 : item.headerAlign === 'left' ? -14 : 0,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={`flex w-full ${HEADER_ALIGN_CLASS[item.headerAlign]}`}
          >
            <h3
              className="border-b-[1.5px] border-[#525530]/65 font-bold uppercase text-[#525530]"
              style={{
                ...HEADER_BORDER_STYLE[item.headerAlign],
                paddingBottom: 'calc(4 * var(--u))',
                fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                fontSize: 'calc(15.2 * var(--u))',
                lineHeight: 'calc(22 * var(--u))',
                letterSpacing: '0.03em',
              }}
            >
              {item.sectionHeader}
            </h3>
          </motion.div>

          {/* Olive-Cream Card with Delicate Inner Dashed Border */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden bg-[#525530] text-center text-white shadow-xs"
            style={{
              marginTop: 'calc(10 * var(--u))',
              width: 'calc(353.3 * var(--u))',
              borderRadius: 'calc(18.1395 * var(--u))',
              paddingTop: 'calc(20 * var(--u))',
              paddingBottom: 'calc(20 * var(--u))',
              paddingLeft: 'calc(18 * var(--u))',
              paddingRight: 'calc(18 * var(--u))',
            }}
          >
            {/* Subtle Inner Champagne-Cream Dashed Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute border border-dashed border-[#F5E7B8]/40"
              style={{
                inset: 'calc(7 * var(--u))',
                borderRadius: 'calc(13 * var(--u))',
              }}
            />

            <div className="relative z-10 flex flex-col items-center">
              <p
                className="uppercase tracking-[0.08em] text-[#F5E7B8]"
                style={{
                  fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                  fontSize: 'calc(12.2 * var(--u))',
                  lineHeight: 'calc(18 * var(--u))',
                }}
              >
                {item.timeLine}
              </p>

              {/* 3-Part Split Date Row: Day of Week | Large Day Numeral | Month - Year */}
              <div
                className="flex w-full items-center justify-center"
                style={{
                  marginTop: 'calc(10 * var(--u))',
                  gap: 'calc(14 * var(--u))',
                }}
              >
                <div
                  className="border-y border-white/45 font-medium text-white"
                  style={{
                    width: 'calc(88 * var(--u))',
                    paddingTop: 'calc(4 * var(--u))',
                    paddingBottom: 'calc(4 * var(--u))',
                    fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                    fontSize: 'calc(13 * var(--u))',
                    lineHeight: 'calc(18 * var(--u))',
                  }}
                >
                  {item.dayOfWeek}
                </div>

                <div
                  className="font-bold text-[#FCF9F2]"
                  style={{
                    fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                    fontSize: 'calc(38 * var(--u))',
                    lineHeight: 'calc(40 * var(--u))',
                  }}
                >
                  {item.dayNumber}
                </div>

                <div
                  className="border-y border-white/45 font-medium text-white"
                  style={{
                    width: 'calc(88 * var(--u))',
                    paddingTop: 'calc(4 * var(--u))',
                    paddingBottom: 'calc(4 * var(--u))',
                    fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                    fontSize: 'calc(13 * var(--u))',
                    lineHeight: 'calc(18 * var(--u))',
                  }}
                >
                  {item.monthYear}
                </div>
              </div>

              <p
                className="text-white/90"
                style={{
                  marginTop: 'calc(10 * var(--u))',
                  fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                  fontSize: 'calc(11.8 * var(--u))',
                  lineHeight: 'calc(18 * var(--u))',
                }}
              >
                {item.lunarDate}
              </p>

              <p
                className="font-bold uppercase text-[#F5E7B8]"
                style={{
                  marginTop: 'calc(12 * var(--u))',
                  fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                  fontSize: 'calc(13.8 * var(--u))',
                  lineHeight: 'calc(20 * var(--u))',
                }}
              >
                {item.venueHeading}
              </p>

              <p
                className="text-white/95"
                style={{
                  marginTop: 'calc(3 * var(--u))',
                  fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                  fontSize: 'calc(11.4 * var(--u))',
                  lineHeight: 'calc(17 * var(--u))',
                }}
              >
                {item.address}
              </p>

              <a
                href={item.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#FCF9F2] font-semibold text-[#525530] shadow-xs transition hover:bg-[#F5E7B8]"
                style={{
                  marginTop: 'calc(14 * var(--u))',
                  gap: 'calc(5 * var(--u))',
                  paddingTop: 'calc(6 * var(--u))',
                  paddingBottom: 'calc(6 * var(--u))',
                  paddingLeft: 'calc(16 * var(--u))',
                  paddingRight: 'calc(16 * var(--u))',
                  fontFamily: '"Lora Regular", "Lora", Georgia, serif',
                  fontSize: 'calc(11.5 * var(--u))',
                  lineHeight: 'calc(16 * var(--u))',
                }}
              >
                <MapPin
                  aria-hidden="true"
                  style={{ width: 'calc(12 * var(--u))', height: 'calc(12 * var(--u))' }}
                />
                <span>Xem chỉ đường</span>
              </a>

              {item.showSongHy && (
                <img
                  src={weddingData.ornaments.songHy}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none object-contain"
                  style={{
                    marginTop: 'calc(14 * var(--u))',
                    width: 'calc(76 * var(--u))',
                    height: 'calc(43 * var(--u))',
                  }}
                />
              )}
            </div>
          </motion.div>
        </div>
      ))}
    </section>
  );
};
