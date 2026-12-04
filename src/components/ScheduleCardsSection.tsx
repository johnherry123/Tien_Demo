import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { SongHyEmblem } from './BotanicalMotifs';

export const ScheduleCardsSection: React.FC = () => {
  return (
    <section
      aria-label="Lịch trình tiệc cưới và bản đồ chỉ đường"
      className="bg-white px-4 pb-12 pt-2 sm:px-6"
    >
      <div className="mx-auto flex max-w-[380px] flex-col gap-6">
        {weddingData.events.map((ev, index) => (
          <motion.article
            key={ev.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[18px] bg-[#525530] px-6 py-7 text-center text-white shadow-[0_18px_38px_-14px_rgba(38,40,18,0.45)] sm:px-7 sm:py-8"
          >
            <h3 className="font-serif text-[16px] font-medium uppercase tracking-[0.14em] sm:text-[17px]">
              {ev.title}
            </h3>

            <p className="mt-2 font-serif text-[13px] tracking-[0.06em] text-white/90 sm:text-[14px]">
              {ev.timeLine}
            </p>

            {/* Date Highlight Flanked by Crisp White Hairlines */}
            <div className="mx-auto my-3.5 w-48 border-y border-white/75 py-1.5">
              <p className="font-serif text-[25px] font-medium tracking-[0.15em] sm:text-[28px]">
                {ev.dateDisplay}
              </p>
            </div>

            <p className="font-serif text-[13.5px] italic text-white/90">{ev.lunarDate}</p>

            <div className="mt-5">
              <p className="font-serif text-[15px] font-medium uppercase tracking-[0.12em]">
                {ev.venueHeading}
              </p>
              <p className="mt-1 font-serif text-[13.5px] leading-relaxed text-white/90">
                {ev.address}
              </p>
            </div>

            {/* Embedded Map Widget + Direct Google Maps Link (Card 1) */}
            {ev.mapEmbedUrl && (
              <div className="mt-4 space-y-2.5">
                <div className="mx-auto overflow-hidden rounded-xl border border-white/25 bg-white/10 shadow-inner">
                  <iframe
                    title={`Bản đồ ${ev.title}`}
                    src={ev.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-32 w-full border-0"
                  />
                </div>
                <a
                  href={ev.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/40 bg-white/15 px-5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/25"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chỉ Đường Google Maps</span>
                  <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                </a>
              </div>
            )}

            {/* Refined Ivory-Gold Song Hỷ Emblem + Direct Maps Link (Card 2) */}
            {ev.showDoubleHappiness && (
              <div className="mt-4 flex flex-col items-center gap-2.5">
                <SongHyEmblem className="h-12 w-24" />
                <a
                  href={ev.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-white/40 bg-white/15 px-5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/25"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mở Bản Đồ Nhà Trai</span>
                  <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                </a>
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
};
