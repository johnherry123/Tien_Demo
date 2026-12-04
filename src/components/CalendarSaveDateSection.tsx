import React from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Download } from 'lucide-react';
import { weddingData } from '../data/weddingData';

// December 2026: Dec 1 is Tuesday (col index 1 in T2..CN)
const DEC_2026_DAYS: Array<number | null> = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, null, null, null,
];

export const CalendarSaveDateSection: React.FC = () => {
  const googleCalendarUrl = (() => {
    const ev = weddingData.calendar.event;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.title,
      dates: `${ev.startIsoUtc}/${ev.endIsoUtc}`,
      details: ev.description,
      location: ev.location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  })();

  const handleDownloadIcs = () => {
    const ev = weddingData.calendar.event;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TienHuongWedding//BotanicalOlive//VI',
      'BEGIN:VEVENT',
      'UID:tien-huong-20261228@wedding.local',
      'DTSTAMP:20261204T080000Z',
      `DTSTART:${ev.startIsoUtc}`,
      `DTEND:${ev.endIsoUtc}`,
      `SUMMARY:${ev.title}`,
      `DESCRIPTION:${ev.description}`,
      `LOCATION:${ev.location}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MinhTien-LanHuong-Wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      aria-label="Lịch ngày cưới tháng 12 năm 2026"
      className="overflow-hidden bg-white px-4 pb-12 pt-6 sm:px-6"
    >
      <div className="relative mx-auto max-w-[322px]">
        {/* Top-Center Photorealistic Gold Wax Seal */}
        <div className="relative z-20 -mb-7 flex justify-center">
          <div className="relative h-14 w-14 select-none">
            <img
              src={weddingData.ornaments.waxSeal}
              alt=""
              aria-hidden="true"
              className="pointer-events-none h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(24,20,6,0.34)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[10.5px] font-semibold tracking-[0.08em] text-[#5C410C]/85 [text-shadow:0_1px_0_rgba(255,240,180,0.5)]"
            >
              T&amp;H
            </span>
          </div>
        </div>

        {/* Main Olive Calendar Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[20px] bg-[#525530] px-5 pb-11 pt-14 text-center text-white shadow-[0_20px_42px_-16px_rgba(38,40,18,0.48)] sm:px-6"
        >
          {/* Studio Cream Rose Corner Decorations Positioned Outside Text Area */}
          <img
            src={weddingData.ornaments.floralRose}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-11 -top-11 z-10 w-24 -rotate-12 -scale-x-100 select-none drop-shadow-[0_10px_18px_rgba(18,22,8,0.28)] sm:-left-12 sm:w-28"
          />
          <img
            src={weddingData.ornaments.floralRose}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-11 -right-11 z-10 w-24 rotate-12 select-none drop-shadow-[0_10px_18px_rgba(18,22,8,0.28)] sm:-bottom-12 sm:-right-12 sm:w-28"
          />

          <p className="font-serif text-[13.5px] font-medium uppercase leading-[1.5] tracking-[0.09em]">
            {weddingData.calendar.titleLine1}
            <br />
            {weddingData.calendar.titleLine2}
          </p>

          <div className="mt-2 flex items-baseline justify-center gap-2">
            <span className="font-script text-[2.7rem] leading-none text-white">
              {weddingData.calendar.monthName}
            </span>
            <span className="font-serif text-xs tracking-[0.2em] text-white/75">
              {weddingData.calendar.year}
            </span>
          </div>

          {/* Weekday Headers (T2..CN) */}
          <div className="mt-4 grid grid-cols-7 text-center font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-white/65">
            <span>T2</span>
            <span>T3</span>
            <span>T4</span>
            <span>T5</span>
            <span>T6</span>
            <span>T7</span>
            <span>CN</span>
          </div>

          {/* Days Grid */}
          <div className="mt-2 grid grid-cols-7 gap-y-1.5 text-center font-serif text-[13.5px]">
            {DEC_2026_DAYS.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="h-9" aria-hidden="true" />;
              }
              const isWedding = day === weddingData.calendar.weddingDay;
              const isIntimate = day === weddingData.calendar.intimateDay;

              return (
                <div key={day} className="relative flex h-9 items-center justify-center">
                  {/* Intimate Feast Highlight (27) */}
                  {isIntimate && (
                    <span
                      aria-hidden="true"
                      className="absolute h-7 w-7 rounded-full border border-dashed border-[#E8CF88]/75"
                    />
                  )}

                  {/* Centered Romantic Heart Badge (28) */}
                  {isWedding && (
                    <svg
                      viewBox="0 0 36 34"
                      aria-hidden="true"
                      className="absolute h-8 w-9 drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
                    >
                      <path
                        d="M18 31 C18 31, 4 21.5, 4 11.5 C4 6.5, 8 3, 12.5 3 C15.2 3, 17.2 4.5, 18 6.4 C18.8 4.5, 20.8 3, 23.5 3 C28 3, 32 6.5, 32 11.5 C32 21.5, 18 31, 18 31 Z"
                        fill="#C43449"
                      />
                    </svg>
                  )}

                  <span
                    className={`relative z-10 ${
                      isWedding
                        ? 'font-semibold text-white'
                        : isIntimate
                        ? 'font-semibold text-[#F4E3AD]'
                        : 'text-white/90'
                    }`}
                  >
                    {day}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Clear Legend */}
          <div className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-4 text-[11px] text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-dashed border-[#E8CF88]" />
              27/12 · Tiệc chung vui
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C43449]" />
              28/12 · Lễ Thành Hôn
            </span>
          </div>
        </motion.div>

        {/* Save Calendar Actions */}
        <div className="relative z-20 mt-10 flex gap-2.5">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#525530] px-3.5 py-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.09em] text-white shadow-sm transition-colors hover:bg-[#414424] sm:text-[11px] sm:tracking-[0.12em]"
          >
            <CalendarPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Google Calendar</span>
          </a>
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#525530]/45 bg-[#F8F5EE] px-3.5 py-2 font-sans text-[10.5px] font-medium uppercase tracking-[0.09em] text-[#000624] transition-colors hover:bg-[#EFECE1] sm:text-[11px] sm:tracking-[0.12em]"
          >
            <Download className="h-3.5 w-3.5 shrink-0 text-[#525530]" aria-hidden="true" />
            <span>Tải Lịch (.ics)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
