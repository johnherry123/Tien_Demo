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
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#FCF9F2] px-7 pb-24 pt-8 sm:px-10 sm:pb-16 sm:pt-12 lg:py-16"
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
        className="pointer-events-none absolute inset-2.5 rounded-[22px] border border-[#C59B27]/25 sm:inset-6 sm:rounded-[28px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8 lg:gap-12">
        {/* Left/Top Couture Typographic Masthead */}
        <div
          ref={textGroupRef}
          className="order-2 flex min-w-0 flex-col items-center text-center md:order-1 md:col-span-6 md:items-start md:text-left"
        >
          <div className="hero-stagger mb-4 inline-flex max-w-full items-center justify-center gap-1.5 rounded-full border border-[#C59B27]/40 bg-[#F4EFE6] px-3.5 py-1.5 text-center sm:mb-5 sm:gap-2 sm:px-4">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#825C18]" aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase leading-snug tracking-[0.12em] text-[#5C5045] sm:text-[11px] sm:tracking-[0.2em]">
              {weddingData.hero.eyebrow}
            </span>
          </div>

          <p className="hero-stagger mb-3 max-w-full break-words text-xs font-medium uppercase tracking-[0.14em] text-[#5C5045]">
            Kính mời: <span className="font-semibold text-[#221E1B]">{guestName}</span>
          </p>

          <h1 className="hero-stagger mb-4 w-full min-w-0 font-display leading-[1.22] tracking-tight text-[#221E1B] sm:mb-5">
            <span className="block text-[clamp(2.2rem,9.5vw,4.25rem)] font-semibold md:text-5xl xl:text-[4.25rem]">
              {weddingData.groom.shortName}
            </span>
            <span className="my-1 flex items-center justify-center gap-3 md:justify-start">
              <span className="h-px w-8 bg-[#C59B27]/55" aria-hidden="true" />
              <span className="font-script text-3xl leading-none text-[#825C18] sm:text-4xl">
                &amp;
              </span>
              <span className="h-px w-8 bg-[#C59B27]/55" aria-hidden="true" />
            </span>
            <span className="block pb-1 text-[clamp(2.2rem,9.5vw,4.25rem)] font-semibold italic md:text-5xl xl:text-[4.25rem]">
              {weddingData.bride.shortName}
            </span>
          </h1>

          <p className="hero-stagger mb-6 max-w-md text-sm font-normal leading-relaxed text-[#5C5045] sm:mb-8 sm:text-base">
            {weddingData.hero.subtitle}
          </p>

          {/* Gilded Date & Location Strip */}
          <div className="hero-stagger flex w-full max-w-md flex-col gap-2.5 border-y border-[#C59B27]/40 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:py-4">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#825C18]">
                {weddingData.hero.dayOfWeek}
              </p>
              <p className="font-display text-xl font-semibold tracking-[0.14em] text-[#221E1B] sm:text-2xl sm:tracking-[0.16em]">
                {weddingData.hero.dateDisplay}
              </p>
            </div>
            <div className="hidden h-9 w-px shrink-0 bg-[#C59B27]/35 sm:block" aria-hidden="true" />
            <div className="min-w-0 sm:text-right">
              <p className="text-xs font-semibold text-[#221E1B]">{weddingData.hero.city}</p>
              <p className="text-xs font-normal text-[#5C5045]">{weddingData.hero.lunarDate}</p>
            </div>
          </div>

          <div className="hero-stagger mt-6 sm:mt-7">
            <button
              type="button"
              onClick={handleScrollDown}
              className="group inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2.5 rounded-full border border-[#C59B27]/50 bg-[#F4EFE6] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#221E1B] transition-all duration-300 hover:border-[#825C18] hover:bg-[#FCF9F2] hover:shadow-[0_10px_28px_rgba(197,155,39,0.16)] sm:gap-3 sm:px-6 sm:text-xs sm:tracking-[0.18em]"
            >
              <span>Khám phá câu chuyện</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-[#825C18] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right/Center Double Hairline Gold Arch Portrait */}
        <div className="order-1 flex min-w-0 justify-center md:order-2 md:col-span-6">
          <div
            ref={archFrameRef}
            className="relative w-full max-w-[235px] sm:max-w-[300px] md:max-w-[335px] lg:max-w-[420px]"
          >
            {/* Outer Running Metallic Arch Hairline */}
            <div
              aria-hidden="true"
              className="rounded-t-[260px] rounded-b-[28px] p-[1px]"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, rgba(138,102,35,0.55) 0%, rgba(212,175,55,0.85) 50%, rgba(110,79,22,0.55) 100%)',
              }}
            >
              <div className="rounded-t-[259px] rounded-b-[27px] bg-[#FCF9F2] p-2 sm:p-3.5">
                {/* Inner Hairline Gold Arch */}
                <div className="relative overflow-hidden rounded-t-[246px] rounded-b-[20px] border border-[#C59B27]/45 shadow-[0_26px_64px_-18px_rgba(34,30,27,0.22)]">
                  <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#F4EFE6] sm:aspect-[3/4.05]">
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
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#221E1B]/68 via-[#221E1B]/25 to-transparent sm:h-32"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center text-center sm:bottom-5">
                    <span className="font-script text-xl text-[#FCF9F2] drop-shadow-sm sm:text-3xl">
                      L&apos;Amour Éternel
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Monogram Seal Stamp */}
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-2 flex h-14 w-14 items-center justify-center rounded-full border border-[#C59B27]/60 bg-[#FCF9F2] shadow-md sm:-bottom-4 sm:-right-5 sm:h-20 sm:w-20"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B27]/35 sm:h-16 sm:w-16">
                <span className="font-display text-xs font-semibold tracking-[0.14em] text-[#825C18] sm:text-base">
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
