import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Download } from 'lucide-react';
import { weddingData } from '../data/weddingData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const DigitBox: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex min-w-0 flex-col items-center rounded-xl border border-[#C59B27]/30 bg-[#1D1815]/85 px-1.5 py-3.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:rounded-2xl sm:px-6 sm:py-7">
      <div className="relative flex h-9 w-full items-center justify-center overflow-hidden text-center sm:h-14 md:h-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="block font-display text-2xl font-semibold leading-none tracking-wider text-liquid-gold-bright sm:text-5xl md:text-6xl"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#E7D9BE]/80 sm:mt-2 sm:text-xs sm:tracking-[0.24em]">
        {label}
      </span>
    </div>
  );
};

// December 2026: Dec 1 is Tuesday (index 1 in T2..CN grid), Dec 27 is Sunday, Dec 28 is Monday
const DECEMBER_2026_DAYS: Array<number | null> = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, null, null, null,
];

export const DarkVelvetCountdownSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ringPathRef = useRef<SVGPathElement>(null);
  const diamondRef = useRef<SVGGElement>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(weddingData.countdown.targetIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingData.countdown.targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const ringEl = ringPathRef.current;
      if (ringEl) {
        if (reduced) {
          gsap.set(ringEl, { strokeDashoffset: 0 });
          if (diamondRef.current) gsap.set(diamondRef.current, { opacity: 1, scale: 1 });
        } else {
          const len = ringEl.getTotalLength();
          gsap.set(ringEl, { strokeDasharray: len, strokeDashoffset: len });
          if (diamondRef.current) gsap.set(diamondRef.current, { opacity: 0, scale: 0.4 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '.wedding-calendar-card',
              start: 'top 78%',
              once: true,
            },
          });

          tl.to(ringEl, {
            strokeDashoffset: 0,
            duration: 1.35,
            ease: 'power3.inOut',
          });
          if (diamondRef.current) {
            tl.to(
              diamondRef.current,
              {
                opacity: 1,
                scale: 1,
                duration: 0.55,
                ease: 'back.out(1.7)',
              },
              '-=0.35'
            );
          }
        }
      }
    },
    { scope: sectionRef }
  );

  const googleCalendarUrl = (() => {
    const ev = weddingData.countdown.calendarEvent;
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
    const ev = weddingData.countdown.calendarEvent;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TienHuongWedding//HauteCouture//VI',
      'BEGIN:VEVENT',
      'UID:tien-huong-20261228@wedding.local',
      'DTSTAMP:20261203T060000Z',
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
      ref={sectionRef}
      aria-label="Đếm ngược và lịch ngày cưới"
      className="relative overflow-hidden border-y border-[#C59B27]/30 bg-[#14110F] px-5 py-20 text-[#FAF5EB] sm:px-8 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(212, 175, 55, 0.11) 0%, rgba(138, 102, 35, 0.04) 38%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-14">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D4AF37] sm:tracking-[0.3em]">
            Đêm Nhung Ánh Nến · Save The Date
          </span>
          <h2 className="font-display text-3xl font-normal leading-[1.18] text-[#FAF5EB] sm:text-5xl">
            Đếm Ngược Tới{' '}
            <span className="italic text-liquid-gold-bright">Giờ Phút Thiêng Liêng</span>
          </h2>
          <p className="mt-3 max-w-md text-xs font-normal leading-relaxed tracking-wide text-[#E7D9BE]/85 sm:text-sm">
            {weddingData.countdown.ceremonySummary}
          </p>
        </div>

        <div className="mx-auto mb-12 grid max-w-3xl grid-cols-4 gap-2 sm:mb-16 sm:gap-5">
          <DigitBox value={timeLeft.days} label="Ngày" />
          <DigitBox value={timeLeft.hours} label="Giờ" />
          <DigitBox value={timeLeft.minutes} label="Phút" />
          <DigitBox value={timeLeft.seconds} label="Giây" />
        </div>

        {/* Luxury Wedding Month Calendar (Tháng 12 · 2026) */}
        <div className="wedding-calendar-card mx-auto max-w-lg rounded-3xl border border-[#C59B27]/35 bg-[#1B1613]/90 p-5 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.75)] sm:p-9">
          <div className="mb-5 flex items-center justify-between border-b border-[#C59B27]/25 pb-4 sm:mb-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37] sm:tracking-[0.26em]">
                Lịch Trọng Đại
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#FAF5EB] sm:text-3xl">
                {weddingData.countdown.monthLabel}
              </h3>
            </div>
            <span className="font-script text-2xl text-liquid-gold-bright">
              {weddingData.monogram}
            </span>
          </div>

          <div className="mb-2.5 grid grid-cols-7 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E7D9BE]/65 sm:mb-3 sm:text-[11px] sm:tracking-[0.18em]">
            <span>T2</span>
            <span>T3</span>
            <span>T4</span>
            <span>T5</span>
            <span>T6</span>
            <span>T7</span>
            <span>CN</span>
          </div>

          <div className="grid grid-cols-7 gap-y-1.5 text-center sm:gap-y-2">
            {DECEMBER_2026_DAYS.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="h-9 sm:h-11" aria-hidden="true" />;
              }
              const isWeddingDay = day === weddingData.countdown.highlightDay;
              const isIntimateMealDay = day === weddingData.countdown.intimateMealDay;

              return (
                <div key={day} className="relative flex h-9 items-center justify-center sm:h-11">
                  <span
                    className={`relative z-10 text-xs sm:text-sm ${
                      isWeddingDay
                        ? 'font-display text-base font-bold text-[#FFF6D6] sm:text-lg'
                        : isIntimateMealDay
                        ? 'font-display text-sm font-semibold text-[#E6C45A] sm:text-base'
                        : 'font-normal text-[#FAF5EB]/85'
                    }`}
                  >
                    {day}
                  </span>

                  {isIntimateMealDay && (
                    <span
                      aria-label="Ngày 27 tháng 12 - Bữa cơm thân mật"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#D4AF37]/65 sm:h-9 sm:w-9"
                    />
                  )}

                  {isWeddingDay && (
                    <svg
                      viewBox="0 0 60 60"
                      aria-label="Ngày cưới 28 tháng 12"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 overflow-visible sm:h-14 sm:w-14"
                    >
                      <defs>
                        <linearGradient id="ringGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#8A6623" />
                          <stop offset="30%" stopColor="#D4AF37" />
                          <stop offset="55%" stopColor="#FFF6D6" />
                          <stop offset="80%" stopColor="#C59B27" />
                          <stop offset="100%" stopColor="#6E4F16" />
                        </linearGradient>
                      </defs>
                      <path
                        ref={ringPathRef}
                        d="M30 11 C42 10, 50 20, 49 31 C48 43, 39 50, 29 49 C18 49, 10 40, 11 29 C12 18, 21 11, 31 11.5"
                        fill="none"
                        stroke="url(#ringGoldGrad)"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                      <g ref={diamondRef} style={{ transformOrigin: '30px 9px' }}>
                        <polygon
                          points="30,2 34.5,6.5 30,11 25.5,6.5"
                          fill="#FFF6D6"
                          stroke="#D4AF37"
                          strokeWidth="1"
                        />
                        <line x1="25.5" y1="6.5" x2="34.5" y2="6.5" stroke="#D4AF37" strokeWidth="0.6" />
                      </g>
                    </svg>
                  )}
                </div>
              );
            })}
          </div>

          {/* Calendar Legend */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-[11px] text-[#E7D9BE]/80">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-dashed border-[#D4AF37]" />
              27/12 · Bữa cơm thân mật
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-liquid-gold" />
              28/12 · Lễ Thành Hôn (12:00)
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-[#C59B27]/25 pt-6 sm:flex-row">
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-liquid-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#14110F] shadow-[0_10px_24px_rgba(212,175,55,0.22)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Lưu Google Calendar</span>
            </a>

            <button
              type="button"
              onClick={handleDownloadIcs}
              className="flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C59B27]/50 bg-transparent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF5EB] transition-colors duration-300 hover:border-[#D4AF37] hover:bg-[#C59B27]/10"
            >
              <Download className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Tải File Lịch (.ics)</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
