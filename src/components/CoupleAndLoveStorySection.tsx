import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ExternalLink, MapPin } from 'lucide-react';
import { FamilySide, weddingData } from '../data/weddingData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FamilyHeraldCard: React.FC<{ side: FamilySide; index: number }> = ({ side, index }) => {
  return (
    <article
      className={`couple-card flex flex-col items-center rounded-3xl border border-[#C59B27]/40 bg-[#F4EFE6]/85 px-6 py-9 text-center shadow-[0_20px_50px_-18px_rgba(34,30,27,0.12)] sm:px-8 sm:py-10 ${
        index === 1 ? 'md:mt-8' : ''
      }`}
    >
      {/* Couture Family Monogram Crest */}
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#C59B27]/50 bg-[#FCF9F2] shadow-sm">
        <span className="font-display text-lg font-semibold tracking-[0.14em] text-liquid-gold">
          {weddingData.monogram}
        </span>
      </div>

      <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8A6623]">
        {side.sideLabel} · {side.role}
      </span>

      <h3 className="mb-4 font-display text-3xl font-semibold text-[#221E1B] sm:text-4xl">
        {side.fullName}
      </h3>

      <div className="mb-5 w-full max-w-xs space-y-1 border-y border-[#C59B27]/25 py-4 text-xs font-medium text-[#221E1B] sm:text-sm">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A6623]">
          Song Thân
        </p>
        <p>Bố: {side.fatherName.replace(/^Ông\s+/i, '')}</p>
        <p>Mẹ: {side.motherName.replace(/^Bà\s+/i, '')}</p>
      </div>

      <p className="mb-4 max-w-xs text-sm font-light leading-relaxed text-[#6B5E52]">
        {side.bio}
      </p>

      <p className="mb-4 flex items-center justify-center gap-1.5 text-xs font-medium text-[#6B5E52]">
        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8A6623]" aria-hidden="true" />
        <span>{side.address}</span>
      </p>

      <a
        href={side.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#C59B27]/50 bg-[#FCF9F2] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#221E1B] transition-all duration-300 hover:border-[#8A6623] hover:shadow-sm"
      >
        <span>Bản Đồ {side.sideLabel}</span>
        <ExternalLink className="h-3.5 w-3.5 text-[#8A6623]" aria-hidden="true" />
      </a>

      <p className="font-script text-3xl text-liquid-gold" aria-label={`Chữ ký ${side.signature}`}>
        {side.signature}
      </p>
    </article>
  );
};

export const CoupleAndLoveStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const ribbonPathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      gsap.from('.couple-card', {
        opacity: 0,
        y: 28,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#couple-intro',
          start: 'top 80%',
        },
      });

      const pathEl = ribbonPathRef.current;
      if (pathEl && storyContainerRef.current) {
        const totalLength = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });

        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: storyContainerRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.65,
          },
        });
      }

      const milestones = gsap.utils.toArray<HTMLElement>('.story-milestone');
      milestones.forEach((card) => {
        const curtain = card.querySelector<HTMLElement>('.story-curtain');
        const frame = card.querySelector<HTMLElement>('.story-frame');
        const copy = card.querySelector<HTMLElement>('.story-copy');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 72%',
            toggleActions: 'play none none reverse',
          },
        });

        if (curtain) {
          tl.fromTo(
            curtain,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.1,
              ease: 'power3.out',
            },
            0
          );
        }

        if (frame) {
          tl.fromTo(
            frame,
            {
              borderColor: 'rgba(197, 155, 39, 0.22)',
              boxShadow: '0 10px 30px -15px rgba(34, 30, 27, 0.08)',
            },
            {
              borderColor: 'rgba(197, 155, 39, 0.72)',
              boxShadow: '0 24px 55px -16px rgba(197, 155, 39, 0.26)',
              duration: 0.9,
              ease: 'power2.out',
            },
            0.25
          );
        }

        if (copy) {
          tl.fromTo(
            copy,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
            0.2
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Part A: Symmetric Two Families & Couple Pedigree */}
      <div id="couple-intro" className="mx-auto max-w-5xl scroll-mt-12">
        <div className="mb-14 flex flex-col items-center text-center sm:mb-16">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8A6623]">
            Gia Đình Hai Họ · Tân Lang &amp; Tân Nương
          </span>
          <h2 className="font-display text-4xl font-normal text-[var(--page-fg)] sm:text-5xl">
            Duyên Lành <span className="italic text-liquid-gold">Trăm Năm</span>
          </h2>
          <div className="mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C59B27]/60 to-transparent" />
        </div>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-10">
          <FamilyHeraldCard side={weddingData.groom} index={0} />
          <FamilyHeraldCard side={weddingData.bride} index={1} />
        </div>
      </div>

      {/* Part B: Asymmetric Love Story with SVG Scrollytelling Golden Silk Ribbon */}
      <div className="mx-auto mt-28 max-w-5xl sm:mt-36">
        <div className="mb-16 flex flex-col items-center text-center sm:mb-24">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8A6623]">
            Sợi Chỉ Vàng Dẫn Chuyện
          </span>
          <h2 className="font-display text-4xl font-normal text-[var(--page-fg)] sm:text-5xl">
            Hành Trình <span className="italic text-liquid-gold">Chuyện Tình</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-[var(--page-muted)]">
            Từng cột mốc được dệt thành dải lụa ánh kim nối liền hai gia đình Nguyễn – Phạm đến ngày chung đôi.
          </p>
        </div>

        <div ref={storyContainerRef} className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 200 1200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-44 -translate-x-1/2 md:block"
          >
            <defs>
              <linearGradient id="silkRibbonGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8A6623" />
                <stop offset="28%" stopColor="#D4AF37" />
                <stop offset="52%" stopColor="#FFF6D6" />
                <stop offset="76%" stopColor="#C59B27" />
                <stop offset="100%" stopColor="#6E4F16" />
              </linearGradient>
            </defs>
            <path
              d="M100 0 C175 140, 25 260, 100 400 C175 540, 25 660, 100 800 C175 940, 25 1060, 100 1200"
              fill="none"
              stroke="rgba(197, 155, 39, 0.14)"
              strokeWidth="1.2"
            />
            <path
              ref={ribbonPathRef}
              d="M100 0 C175 140, 25 260, 100 400 C175 540, 25 660, 100 800 C175 940, 25 1060, 100 1200"
              fill="none"
              stroke="url(#silkRibbonGradient)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 flex flex-col gap-20 sm:gap-28">
            {weddingData.loveStory.map((milestone) => {
              const isRight = milestone.align === 'right';
              return (
                <article
                  key={milestone.id}
                  className="story-milestone grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10"
                >
                  <div
                    className={`md:col-span-5 ${
                      isRight ? 'md:col-start-8 md:order-2' : 'md:col-start-1'
                    }`}
                  >
                    <div className="story-frame relative rounded-2xl border border-[#C59B27]/35 bg-[#F4EFE6] p-2.5 transition-colors">
                      <div className="story-curtain aspect-[4/5] overflow-hidden rounded-xl">
                        <img
                          src={milestone.image}
                          alt={milestone.title}
                          loading="lazy"
                          className={`h-full w-full object-cover ${milestone.focalPoint}`}
                        />
                      </div>
                      <span className="absolute -top-3.5 left-5 rounded-full border border-[#C59B27]/45 bg-[#FCF9F2] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6623] shadow-sm">
                        {milestone.year}
                      </span>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center md:col-span-2 md:col-start-6 md:flex"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B27]/60 bg-[#FCF9F2] shadow-[0_0_20px_rgba(212,175,55,0.28)]">
                      <span className="h-2.5 w-2.5 rounded-full bg-liquid-gold" />
                    </div>
                  </div>

                  <div
                    className={`story-copy md:col-span-5 ${
                      isRight ? 'md:col-start-1 md:order-1 md:text-right' : 'md:col-start-8'
                    }`}
                  >
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8A6623]">
                      {milestone.chapter}
                    </p>
                    <h3 className="mb-3 font-display text-3xl font-semibold text-[var(--page-fg)] sm:text-4xl">
                      {milestone.title}
                    </h3>
                    <p className="mb-4 text-sm font-light leading-relaxed text-[var(--page-muted)] sm:text-base">
                      {milestone.caption}
                    </p>
                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6623] ${
                        isRight ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{milestone.location}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
