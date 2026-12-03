import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, ExternalLink, Home, MapPin, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const EventsAndDressCodeSection: React.FC = () => {
  const [activeSwatchId, setActiveSwatchId] = useState<string>(weddingData.dressCode[1].id);
  const [rippleKey, setRippleKey] = useState<number>(0);

  const activeSwatch =
    weddingData.dressCode.find((s) => s.id === activeSwatchId) ?? weddingData.dressCode[0];

  const handleSelectSwatch = (id: string) => {
    setActiveSwatchId(id);
    setRippleKey((k) => k + 1);
  };

  return (
    <section
      aria-label="Lịch trình hôn lễ, bản đồ hai gia đình và quy định trang phục"
      className="relative bg-[#FCF9F2] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col items-center text-center sm:mb-16">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#825C18]">
            Trân Trọng Kính Mời
          </span>
          <h2 className="font-display text-3xl font-normal leading-[1.18] text-[#221E1B] sm:text-5xl">
            Nghi Thức &amp; <span className="italic text-[#825C18]">Chung Vui</span>
          </h2>
          <div className="mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C59B27]/60 to-transparent" />
        </div>

        {/* Two European Beveled Invitation Cards (Bữa cơm thân mật 27/12 & Lễ Thành Hôn 28/12) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {weddingData.events.map((ev) => (
            <div
              key={ev.id}
              className="beveled-card bg-gradient-to-br from-[#8A6623]/60 via-[#D4AF37]/80 to-[#6E4F16]/55 p-[1px] shadow-[0_24px_60px_-20px_rgba(34,30,27,0.16)]"
            >
              <article className="beveled-card flex h-full flex-col justify-between bg-[#FCF9F2] p-5 sm:p-9">
                <div>
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8A6623]">
                      {ev.badge}
                    </span>
                    <span className="h-px flex-1 bg-[#C59B27]/30" aria-hidden="true" />
                  </div>

                  <h3 className="mb-4 font-display text-3xl font-semibold text-[#221E1B] sm:text-4xl">
                    {ev.title}
                  </h3>

                  <div className="mb-5 space-y-3 border-y border-[#C59B27]/25 py-5 text-sm text-[#221E1B]">
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#825C18]" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-[#221E1B]">{ev.time}</p>
                        <p className="text-xs font-medium text-[#5C5045]">{ev.dateLabel}</p>
                        <p className="mt-0.5 text-xs font-normal italic text-[#5C5045]">
                          {ev.lunarDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#825C18]" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-[#221E1B]">{ev.venueName}</p>
                        <p className="text-xs font-normal leading-relaxed text-[#5C5045]">
                          {ev.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mb-7 text-xs font-normal leading-relaxed text-[#5C5045]">
                    {ev.dressHint}
                  </p>
                </div>

                <a
                  href={ev.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C59B27]/55 bg-[#F4EFE6]/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#221E1B] transition-all duration-300 hover:border-[#C59B27] hover:bg-[#FCF9F2] hover:shadow-[0_10px_28px_rgba(197,155,39,0.16)]"
                >
                  <span>{ev.mapButtonLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8A6623]" aria-hidden="true" />
                </a>
              </article>
            </div>
          ))}
        </div>

        {/* Dedicated Twin Google Maps Panel for Both Families (Nhà Trai & Nhà Gái) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {weddingData.familyLocations.map((loc) => (
            <div
              key={loc.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#C59B27]/35 bg-[#F4EFE6]/75 p-5 sm:flex-row sm:items-center sm:gap-4 sm:p-6"
            >
              <div className="mb-4 min-w-0 sm:mb-0">
                <div className="mb-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A6623]">
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{loc.label}</span>
                </div>
                <p className="font-display text-xl font-semibold text-[#221E1B]">{loc.person}</p>
                <p className="mt-0.5 text-xs font-medium text-[#5C5045]">{loc.parents}</p>
                <p className="mt-1 text-xs font-normal text-[#5C5045]">{loc.address}</p>
              </div>
              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-liquid-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#14110F] shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          ))}
        </div>

        {/* Interactive Dress Code Swatch Bar */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-[#C59B27]/35 bg-[#F4EFE6]/80 p-5 text-center shadow-[0_18px_50px_-20px_rgba(34,30,27,0.1)] sm:mt-16 sm:p-11">
          <div className="mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A6623] sm:tracking-[0.28em]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Trang Phục Dự Tiệc · Dress Code</span>
          </div>
          <h3 className="mb-2 font-display text-2xl font-normal leading-[1.2] text-[#221E1B] sm:text-4xl">
            Bảng Màu <span className="italic text-liquid-gold">Champagne Couture</span>
          </h3>
          <p className="mx-auto mb-7 max-w-md text-xs font-normal leading-relaxed text-[#5C5045] sm:mb-8 sm:text-sm">
            Chạm vào từng sắc màu để xem gợi ý chất liệu và phong cách đồng điệu cùng lễ cưới.
          </p>

          <div
            role="radiogroup"
            aria-label="Chọn bảng màu Dress Code để xem gợi ý"
            className="mx-auto grid max-w-xs grid-cols-2 gap-4 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-9"
          >
            {weddingData.dressCode.map((swatch) => {
              const isSelected = swatch.id === activeSwatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectSwatch(swatch.id)}
                  className="group relative flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center gap-2.5 px-2 py-1"
                >
                  <span className="relative flex h-14 w-14 items-center justify-center sm:h-16 sm:w-16">
                    {isSelected && (
                      <motion.span
                        key={`${swatch.id}-${rippleKey}`}
                        aria-hidden="true"
                        initial={{ scale: 0.75, opacity: 0.85 }}
                        animate={{ scale: 1.48, opacity: 0 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute inset-0 rounded-full border border-[#C59B27]"
                      />
                    )}
                    <span
                      className={`h-12 w-12 rounded-full transition-all duration-300 sm:h-14 sm:w-14 ${
                        isSelected
                          ? 'scale-105 ring-2 ring-[#C59B27] ring-offset-4 ring-offset-[#F4EFE6]'
                          : 'group-hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: swatch.hex,
                        border: `1px solid ${swatch.borderHex}`,
                        boxShadow:
                          'inset 0 2px 6px rgba(255,255,255,0.45), 0 8px 18px rgba(34,30,27,0.1)',
                      }}
                    />
                  </span>
                  <span
                    className={`text-xs tracking-wide transition-colors ${
                      isSelected ? 'font-semibold text-[#221E1B]' : 'font-normal text-[#6B5E52]'
                    }`}
                  >
                    {swatch.name}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSwatch.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-8 max-w-lg rounded-2xl border border-[#C59B27]/30 bg-[#FCF9F2]/90 px-5 py-4"
            >
              <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A6623]">
                {activeSwatch.name} · {activeSwatch.fabricNote}
              </p>
              <p className="text-sm font-light leading-relaxed text-[#221E1B]">
                {activeSwatch.suggestion}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
