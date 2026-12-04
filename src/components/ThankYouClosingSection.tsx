import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareHeart } from 'lucide-react';
import { GuestWish, weddingData } from '../data/weddingData';

interface ThankYouClosingSectionProps {
  wishes: GuestWish[];
  onOpenWishes: () => void;
  onOpenPhoto?: (src: string) => void;
}

export const ThankYouClosingSection: React.FC<ThankYouClosingSectionProps> = ({
  wishes,
  onOpenWishes,
  onOpenPhoto,
}) => {
  return (
    <section
      aria-label="Lời cảm ơn và ảnh kết"
      className="relative overflow-hidden bg-white pt-8 text-center text-[#000624]"
    >
      <div className="mx-auto max-w-[420px] px-5">
        {/* Editorial Olive Stationery Thank You Emblem with Real Rose Spray & Gold Wax Seal */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-60 flex-col items-center pt-4"
        >
          {/* Studio Cream Rose & Greenery Accent Behind Top-Left Corner */}
          <img
            src={weddingData.ornaments.floralRose}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-2 z-0 w-28 -rotate-12 -scale-x-100 select-none drop-shadow-[0_8px_14px_rgba(24,28,12,0.18)]"
          />

          {/* Studio Gold Wax Seal Centered on Top Rim */}
          <div className="relative z-20 -mb-6 flex items-center justify-center">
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

          {/* Olive Cotton Stationery Card with Delicate Double Ivory Hairline Border */}
          <div className="relative z-10 w-full rounded-[18px] bg-[#525530] p-2 text-white shadow-[0_18px_38px_-14px_rgba(38,40,18,0.46)]">
            <div className="rounded-[12px] border border-[#E8DFC8]/40 px-5 pb-5 pt-7">
              <p className="font-script text-[2.85rem] leading-none text-white">
                {weddingData.closing.title}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Closing Gratitude Message */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-7 max-w-[360px] font-serif text-[13px] leading-[1.75] text-[#000624] sm:text-sm"
        >
          {weddingData.closing.message}
        </motion.p>

        {/* Compact Inline Wishes Preview + CTA */}
        <div className="mt-7 rounded-2xl border border-[#525530]/20 bg-[#F8F5EE] p-4 text-left lg:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#525530]">
              Sổ Lưu Bút ({wishes.length})
            </span>
            <button
              type="button"
              onClick={onOpenWishes}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full bg-[#525530] px-3.5 py-1.5 font-sans text-[11px] font-medium text-white transition-colors hover:bg-[#414424]"
            >
              <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gửi lời chúc</span>
            </button>
          </div>
          <div className="space-y-2.5">
            {wishes.slice(0, 2).map((w) => (
              <div
                key={w.id}
                className="rounded-xl border border-[#525530]/12 bg-white px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif text-xs font-semibold text-[#000624]">{w.name}</p>
                  <span className="text-[10px] font-medium text-[#525530]">
                    {w.attendance === 'attending' ? `Tham dự · ${w.guestsCount}` : 'Chúc từ xa'}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 font-serif text-xs text-[#2B3045]">{w.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Closing Feathered Portrait Blending Smoothly into White Canvas */}
      <button
        type="button"
        onClick={() => onOpenPhoto?.(weddingData.closing.image)}
        aria-label="Phóng to ảnh kết Minh Tiến và Lan Hương"
        className="group relative mt-6 block w-full cursor-pointer overflow-hidden pb-20 lg:pb-0"
      >
        <div className="aspect-[4/4.3] w-full overflow-hidden">
          <img
            src={weddingData.closing.image}
            alt="Minh Tiến và Lan Hương — Trân trọng cảm ơn"
            loading="lazy"
            className={`mask-feather-top h-full w-full object-cover ${weddingData.closing.focalPoint} transition-transform duration-700 group-hover:scale-[1.02]`}
          />
        </div>
      </button>
    </section>
  );
};
