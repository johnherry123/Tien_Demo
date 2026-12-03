import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  guestName: string;
  isRevealed: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ guestName, isRevealed }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const archFrameRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  // Subtle reveal animation synced with Mist dissipation
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!isRevealed) return;

      if (photoRef.current && !reduced) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.08 },
          { scale: 1.0, duration: 1.6, ease: 'power3.out' }
        );
      }

      if (textGroupRef.current && !reduced) {
        gsap.fromTo(
          textGroupRef.current.querySelectorAll('.hero-stagger'),
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.11,
            ease: 'power3.out',
            delay: 0.12,
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [isRevealed] }
  );

  // Parallax arch depth on scroll
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !photoRef.current || !archFrameRef.current) return;

      gsap.to(photoRef.current, {
        yPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const handleScrollDown = () => {
    const next = document.getElementById('couple-intro');
    next?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Trang bìa thiệp cưới Nguyễn Minh Tiến và Phạm Lan Hương"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-transparent px-5 pb-14 pt-12 sm:px-8 lg:py-16"
    >
      {/* Subtle warm radial silk glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(244, 239, 230, 0.95) 0%, rgba(252, 249, 242, 0.2) 70%, transparent 100%)',
        }}
      />

      {/* Editorial Corner Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[28px] border border-[#C59B27]/20 sm:inset-7"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left/Top Couture Typographic Masthead */}
        <div
          ref={textGroupRef}
          className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-6 lg:items-start lg:text-left"
        >
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-[#C59B27]/35 bg-[#F4EFE6]/80 px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#8A6623]" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6B5E52] sm:text-[11px]">
              {weddingData.hero.eyebrow}
            </span>
          </div>

          <p className="hero-stagger mb-3 text-xs font-medium tracking-[0.16em] text-[#6B5E52] uppercase">
            Kính mời: <span className="text-[#221E1B]">{guestName}</span>
          </p>

          <h1 className="hero-stagger mb-5 font-display leading-[0.95] tracking-tight">
            <span className="block text-5xl font-normal text-[#221E1B] sm:text-6xl xl:text-7xl">
              {weddingData.groom.shortName}
            </span>
            <span className="my-1 block font-script text-4xl text-liquid-gold foil-animated sm:text-5xl lg:pl-14">
              &amp;
            </span>
            <span className="block text-5xl font-semibold italic text-liquid-gold foil-animated sm:text-6xl xl:text-7xl">
              {weddingData.bride.shortName}
            </span>
          </h1>

          <p className="hero-stagger mb-8 max-w-md text-sm font-light leading-relaxed text-[#6B5E52] sm:text-base">
            {weddingData.hero.subtitle}
          </p>

          {/* Gilded Date & Location Strip */}
          <div className="hero-stagger flex w-full max-w-md flex-col gap-3 border-y border-[#C59B27]/35 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A6623]">
                {weddingData.hero.dayOfWeek}
              </p>
              <p className="font-display text-2xl font-semibold tracking-[0.18em] text-[#221E1B]">
                {weddingData.hero.dateDisplay}
              </p>
            </div>
            <div className="hidden h-9 w-px bg-[#C59B27]/35 sm:block" aria-hidden="true" />
            <div className="sm:text-right">
              <p className="text-xs font-medium text-[#221E1B]">{weddingData.hero.city}</p>
              <p className="text-xs font-light text-[#6B5E52]">{weddingData.hero.lunarDate}</p>
            </div>
          </div>

          <div className="hero-stagger mt-7">
            <button
              type="button"
              onClick={handleScrollDown}
              className="group inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-3 rounded-full border border-[#C59B27]/45 bg-[#F4EFE6]/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#221E1B] transition-all duration-300 hover:border-[#C59B27] hover:bg-[#FCF9F2] hover:shadow-[0_10px_28px_rgba(197,155,39,0.16)]"
            >
              <span>Khám phá câu chuyện</span>
              <ChevronDown
                className="h-4 w-4 text-[#8A6623] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right/Center Double Hairline Gold Arch Portrait */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6">
          <div
            ref={archFrameRef}
            className="relative w-full max-w-[360px] sm:max-w-[410px] lg:max-w-[440px]"
          >
            {/* Outer Running Metallic Arch Hairline */}
            <div
              aria-hidden="true"
              className="foil-animated rounded-t-[260px] rounded-b-[28px] p-[1px]"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, rgba(138,102,35,0.45) 0%, rgba(212,175,55,0.9) 25%, rgba(255,246,214,0.95) 50%, rgba(197,155,39,0.75) 75%, rgba(110,79,22,0.45) 100%)',
                backgroundSize: '200% auto',
              }}
            >
              <div className="rounded-t-[259px] rounded-b-[27px] bg-[#FCF9F2] p-2.5 sm:p-3.5">
                {/* Inner Hairline Gold Arch */}
                <div className="relative overflow-hidden rounded-t-[246px] rounded-b-[20px] border border-[#C59B27]/45 shadow-[0_26px_64px_-18px_rgba(34,30,27,0.22)]">
                  <div className="aspect-[3/4.1] w-full overflow-hidden bg-[#F4EFE6]">
                    <img
                      ref={photoRef}
                      src={weddingData.hero.image}
                      alt="Nguyễn Minh Tiến và Phạm Lan Hương — Ảnh cưới chính thức"
                      className={`h-full w-full object-cover ${weddingData.hero.focalPoint} will-change-transform`}
                    />
                  </div>
                  {/* Soft warm champagne bottom vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#221E1B]/68 via-[#221E1B]/25 to-transparent"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center text-center">
                    <span className="font-script text-2xl text-[#FFF6D6] drop-shadow-sm sm:text-3xl">
                      L&apos;Amour Éternel
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Monogram Seal Stamp */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-2 flex h-16 w-16 items-center justify-center rounded-full border border-[#C59B27]/60 bg-[#FCF9F2] shadow-md sm:-right-5 sm:h-20 sm:w-20"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B27]/35 sm:h-16 sm:w-16">
                <span className="font-display text-sm font-semibold tracking-[0.14em] text-liquid-gold sm:text-base">
                  {weddingData.monogram}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
