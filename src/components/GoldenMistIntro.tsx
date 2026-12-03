import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { weddingData } from '../data/weddingData';
import { weddingAudio } from '../utils/audioEngine';

interface GoldenMistIntroProps {
  guestName: string;
  onRevealStart: () => void;
  onRevealComplete: () => void;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  hueShift: number;
  isBokeh: boolean;
}

const GRID_COLS = 16;
const GRID_ROWS = 20;
const TOTAL_CELLS = GRID_COLS * GRID_ROWS;
const WIPE_THRESHOLD = 0.25;

export const GoldenMistIntro: React.FC<GoldenMistIntroProps> = ({
  guestName,
  onRevealStart,
  onRevealComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const veilCanvasRef = useRef<HTMLCanvasElement>(null);
  const dustCanvasRef = useRef<HTMLCanvasElement>(null);
  const mistLayerRef = useRef<HTMLDivElement>(null);
  const uiLayerRef = useRef<HTMLDivElement>(null);

  const [hasInteracted, setHasInteracted] = useState(false);
  const [blurPx, setBlurPx] = useState(14);
  const [isDissipating, setIsDissipating] = useState(false);

  // Virtual 16x20 boolean grid for O(1) coverage tracking (no getImageData!)
  const gridRef = useRef<Uint8Array>(new Uint8Array(TOTAL_CELLS));
  const wipedCountRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const revealedRef = useRef(false);
  const particlesRef = useRef<DustParticle[]>([]);
  const rafIdRef = useRef<number | null>(null);
  const audioUnlockedRef = useRef(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const paintVeilCanvas = useCallback(() => {
    const canvas = veilCanvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Base champagne ivory mist
    const baseGrad = ctx.createLinearGradient(0, 0, w, h);
    baseGrad.addColorStop(0, '#FCF8F0');
    baseGrad.addColorStop(0.45, '#F5EBD6');
    baseGrad.addColorStop(1, '#EFE3C8');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Soft layered silk cloud blooms with champagne gold sheen
    const clouds = [
      { cx: w * 0.22, cy: h * 0.24, r: Math.max(w, h) * 0.55, c0: 'rgba(255, 251, 240, 0.92)', c1: 'rgba(216, 183, 108, 0.22)' },
      { cx: w * 0.78, cy: h * 0.30, r: Math.max(w, h) * 0.50, c0: 'rgba(216, 183, 108, 0.28)', c1: 'rgba(252, 248, 240, 0.0)' },
      { cx: w * 0.50, cy: h * 0.62, r: Math.max(w, h) * 0.62, c0: 'rgba(248, 236, 208, 0.85)', c1: 'rgba(216, 183, 108, 0.16)' },
      { cx: w * 0.28, cy: h * 0.82, r: Math.max(w, h) * 0.45, c0: 'rgba(216, 183, 108, 0.25)', c1: 'rgba(239, 227, 200, 0.0)' },
    ];

    for (const cloud of clouds) {
      const g = ctx.createRadialGradient(cloud.cx, cloud.cy, 0, cloud.cx, cloud.cy, cloud.r);
      g.addColorStop(0, cloud.c0);
      g.addColorStop(0.65, cloud.c1);
      g.addColorStop(1, 'rgba(252, 248, 240, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    // Fine silk diagonal luster bands
    const sheen = ctx.createLinearGradient(0, h * 0.2, w, h * 0.8);
    sheen.addColorStop(0, 'rgba(255, 246, 214, 0)');
    sheen.addColorStop(0.35, 'rgba(255, 246, 214, 0.35)');
    sheen.addColorStop(0.5, 'rgba(216, 183, 108, 0.18)');
    sheen.addColorStop(0.7, 'rgba(255, 250, 238, 0.25)');
    sheen.addColorStop(1, 'rgba(255, 246, 214, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Delicate ambient 24k shimmer specks embedded in mist
    const speckCount = Math.min(260, Math.floor((w * h) / 4800));
    for (let i = 0; i < speckCount; i++) {
      const sx = ((i * 7919) % 1000) / 1000 * w;
      const sy = ((i * 6271) % 1000) / 1000 * h;
      const sr = (i % 3 === 0 ? 1.6 : 0.85);
      const alpha = 0.2 + (i % 5) * 0.11;
      ctx.fillStyle = i % 2 === 0
        ? `rgba(212, 175, 55, ${alpha})`
        : `rgba(255, 248, 224, ${alpha + 0.15})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }, []);

  const resizeDustCanvas = useCallback(() => {
    const dustCanvas = dustCanvasRef.current;
    if (!dustCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    dustCanvas.width = Math.floor(w * dpr);
    dustCanvas.height = Math.floor(h * dpr);
    dustCanvas.style.width = `${w}px`;
    dustCanvas.style.height = `${h}px`;
  }, []);

  const spawnDustAt = useCallback((x: number, y: number, vx: number, vy: number, burst = false) => {
    if (prefersReducedMotion) return;
    const count = burst ? 4 : 3;
    const list = particlesRef.current;
    for (let i = 0; i < count; i++) {
      const isBokeh = Math.random() < 0.22;
      const spreadAngle = Math.random() * Math.PI * 2;
      const speed = burst ? 0.5 + Math.random() * 1.4 : 0.25 + Math.random() * 0.7;
      list.push({
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 26,
        vx: vx * 0.12 + Math.cos(spreadAngle) * speed,
        vy: -0.65 - Math.random() * 1.25 + vy * 0.08, // floats upward like enchanted gold dust
        radius: isBokeh ? 3.2 + Math.random() * 4.5 : 1.1 + Math.random() * 2.2,
        alpha: isBokeh ? 0.42 : 0.9,
        life: 0,
        maxLife: isBokeh ? 48 + Math.random() * 28 : 34 + Math.random() * 26,
        hueShift: Math.random(),
        isBokeh,
      });
    }
    if (list.length > 260) {
      list.splice(0, list.length - 260);
    }
  }, [prefersReducedMotion]);

  const triggerGoldenSunburstBloom = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setIsDissipating(true);
    onRevealStart();

    // Release subtle upward veil of celebratory 24k gold dust across center
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (!prefersReducedMotion) {
      for (let i = 0; i < 42; i++) {
        spawnDustAt(
          w * 0.15 + Math.random() * w * 0.7,
          h * 0.25 + Math.random() * h * 0.55,
          (Math.random() - 0.5) * 2,
          -1.8 - Math.random() * 2,
          true
        );
      }
    }

    setBlurPx(0);

    const tl = gsap.timeline({
      onComplete: () => {
        onRevealComplete();
      },
    });

    if (uiLayerRef.current) {
      tl.to(uiLayerRef.current, {
        opacity: 0,
        y: -12,
        duration: prefersReducedMotion ? 0.2 : 0.6,
        ease: 'power2.out',
      }, 0);
    }

    if (mistLayerRef.current) {
      tl.to(mistLayerRef.current, {
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 1.06,
        duration: prefersReducedMotion ? 0.35 : 1.4,
        ease: 'power3.out',
      }, 0.08);
    }

    if (containerRef.current) {
      tl.to(containerRef.current, {
        opacity: 0,
        duration: prefersReducedMotion ? 0.3 : 1.4,
        ease: 'power2.out',
      }, 0.2);
    }
  }, [onRevealComplete, onRevealStart, prefersReducedMotion, spawnDustAt]);

  const markGridArea = useCallback((x: number, y: number, radius: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // Focus central region where the couple portrait sits (12%..88% X, 10%..88% Y)
    const minX = w * 0.12;
    const maxX = w * 0.88;
    const minY = h * 0.10;
    const maxY = h * 0.88;
    const spanW = maxX - minX;
    const spanH = maxY - minY;
    if (spanW <= 0 || spanH <= 0) return;

    const cStart = Math.max(0, Math.floor(((x - radius - minX) / spanW) * GRID_COLS));
    const cEnd = Math.min(GRID_COLS - 1, Math.floor(((x + radius - minX) / spanW) * GRID_COLS));
    const rStart = Math.max(0, Math.floor(((y - radius - minY) / spanH) * GRID_ROWS));
    const rEnd = Math.min(GRID_ROWS - 1, Math.floor(((y + radius - minY) / spanH) * GRID_ROWS));

    if (cEnd < 0 || cStart >= GRID_COLS || rEnd < 0 || rStart >= GRID_ROWS) return;

    const grid = gridRef.current;
    let changed = false;
    for (let r = rStart; r <= rEnd; r++) {
      for (let c = cStart; c <= cEnd; c++) {
        const idx = r * GRID_COLS + c;
        if (grid[idx] === 0) {
          grid[idx] = 1;
          wipedCountRef.current += 1;
          changed = true;
        }
      }
    }

    if (changed) {
      const ratio = wipedCountRef.current / TOTAL_CELLS;
      const normalized = Math.min(1, ratio / WIPE_THRESHOLD);
      setBlurPx(Math.max(0, Math.round(14 * (1 - normalized * 0.78) * 10) / 10));
      if (ratio >= WIPE_THRESHOLD && !revealedRef.current) {
        triggerGoldenSunburstBloom();
      }
    }
  }, [triggerGoldenSunburstBloom]);

  const eraseSoftFeathered = useCallback((x: number, y: number) => {
    const canvas = veilCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const radius = Math.min(92, Math.max(58, window.innerWidth * 0.085));

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'destination-out';

    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.45)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    markGridArea(x, y, radius * 0.65);
  }, [markGridArea]);

  const stampInterpolatedPath = useCallback((x1: number, y1: number, x2: number, y2: number) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const step = 4; // 4px lerp interval for silky unbroken ribbon
    const steps = Math.max(1, Math.ceil(dist / step));

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ix = x1 + dx * t;
      const iy = y1 + dy * t;
      eraseSoftFeathered(ix, iy);
    }

    spawnDustAt(x2, y2, dx, dy);
  }, [eraseSoftFeathered, spawnDustAt]);

  // Paint initial mist & run 60fps particle animation loop
  useEffect(() => {
    paintVeilCanvas();
    resizeDustCanvas();

    const handleResize = () => {
      if (!revealedRef.current) {
        paintVeilCanvas();
      }
      resizeDustCanvas();
    };
    window.addEventListener('resize', handleResize);

    const renderParticles = () => {
      const dustCanvas = dustCanvasRef.current;
      if (dustCanvas) {
        const ctx = dustCanvas.getContext('2d');
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = window.innerWidth;
          const h = window.innerHeight;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          const particles = particlesRef.current;
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.life += 1;
            if (p.life >= p.maxLife) {
              particles.splice(i, 1);
              continue;
            }
            p.x += p.vx + Math.sin(p.life * 0.16) * 0.25;
            p.y += p.vy;
            p.vy *= 0.985;
            p.vx *= 0.96;

            const progress = p.life / p.maxLife;
            const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
            const currentAlpha = Math.max(0, p.alpha * fade);

            if (p.isBokeh) {
              const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.2);
              g.addColorStop(0, `rgba(255, 246, 214, ${currentAlpha})`);
              g.addColorStop(0.5, `rgba(212, 175, 55, ${currentAlpha * 0.55})`);
              g.addColorStop(1, 'rgba(212, 175, 55, 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillStyle =
                p.hueShift > 0.45
                  ? `rgba(255, 246, 214, ${currentAlpha})`
                  : `rgba(212, 175, 55, ${currentAlpha})`;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      rafIdRef.current = window.requestAnimationFrame(renderParticles);
    };

    rafIdRef.current = window.requestAnimationFrame(renderParticles);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [paintVeilCanvas, resizeDustCanvas]);

  const unlockAudioOnce = useCallback(() => {
    if (!audioUnlockedRef.current) {
      audioUnlockedRef.current = true;
      weddingAudio.unlockAndFadeIn();
    }
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    unlockAudioOnce();
    if (!hasInteracted) setHasInteracted(true);
    isPointerDownRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const x = e.clientX;
    const y = e.clientY;
    lastPosRef.current = { x, y };
    eraseSoftFeathered(x, y);
    spawnDustAt(x, y, 0, -1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    const shouldBrush = e.pointerType === 'mouse' ? true : isPointerDownRef.current;
    if (!shouldBrush) return;

    const x = e.clientX;
    const y = e.clientY;

    // Gentle hover dust even before click on desktop, full wipe once active or dragged
    if (e.pointerType === 'mouse' && !isPointerDownRef.current) {
      if (!lastPosRef.current) {
        lastPosRef.current = { x, y };
        return;
      }
      const dx = x - lastPosRef.current.x;
      const dy = y - lastPosRef.current.y;
      if (Math.hypot(dx, dy) > 8) {
        if (!hasInteracted) setHasInteracted(true);
        stampInterpolatedPath(lastPosRef.current.x, lastPosRef.current.y, x, y);
        lastPosRef.current = { x, y };
      }
      return;
    }

    if (!lastPosRef.current) {
      lastPosRef.current = { x, y };
      eraseSoftFeathered(x, y);
      return;
    }

    stampInterpolatedPath(lastPosRef.current.x, lastPosRef.current.y, x, y);
    lastPosRef.current = { x, y };
  };

  const handlePointerUp = () => {
    isPointerDownRef.current = false;
    lastPosRef.current = null;
  };

  const handleInstantOpen = () => {
    unlockAudioOnce();
    setHasInteracted(true);
    triggerGoldenSunburstBloom();
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Màn mở đầu vén màn sương bụi vàng"
      className="fixed inset-0 z-50 select-none overflow-hidden"
      style={{
        touchAction: 'none',
        overscrollBehavior: 'none',
        pointerEvents: isDissipating ? 'none' : 'auto',
      }}
    >
      {/* Frosted Blur Backdrop over HeroSection */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-[backdrop-filter] duration-150"
        style={{
          backdropFilter: `blur(${blurPx}px)`,
          WebkitBackdropFilter: `blur(${blurPx}px)`,
        }}
      />

      {/* Canvas 1: Pearl & Champagne Veil */}
      <div ref={mistLayerRef} className="absolute inset-0 origin-center will-change-transform">
        <canvas
          ref={veilCanvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block h-full w-full cursor-grab active:cursor-grabbing"
          style={{ touchAction: 'none' }}
        />
      </div>

      {/* Canvas 2: 24K Rising Gold Dust FX */}
      <canvas
        ref={dustCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 block h-full w-full"
      />

      {/* Greeting Overlay */}
      <div
        ref={uiLayerRef}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between px-6 py-10 sm:py-14"
      >
        <div className="h-6" aria-hidden="true" />

        <div
          className={`flex max-w-md flex-col items-center text-center transition-all duration-700 ease-out ${
            hasInteracted ? 'opacity-15 scale-[0.97]' : 'opacity-100 scale-100'
          }`}
        >
          {/* Gilded Monogram Emblem */}
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#C59B27]/45 bg-[#FCF9F2]/60 shadow-[0_8px_32px_rgba(138,102,35,0.12)] backdrop-blur-sm">
            <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full border border-[#C59B27]/30">
              <span className="font-display text-2xl font-semibold tracking-[0.16em] text-liquid-gold foil-animated">
                {weddingData.monogram}
              </span>
            </div>
          </div>

          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.28em] text-[#6B5E52]">
            Thiệp Mời Danh Dự
          </p>

          <p className="mb-1 text-sm font-light text-[#6B5E52]">Trân trọng kính mời</p>
          <h2 className="mb-7 font-display text-3xl font-semibold italic tracking-wide text-liquid-gold foil-animated sm:text-4xl">
            {guestName}
          </h2>

          {/* Infinity Gesture Hint */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex h-12 w-28 items-center justify-center">
              <svg
                viewBox="0 0 120 44"
                className="h-full w-full opacity-75"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="infinityGold" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8A6623" />
                    <stop offset="35%" stopColor="#D4AF37" />
                    <stop offset="55%" stopColor="#FFF6D6" />
                    <stop offset="100%" stopColor="#6E4F16" />
                  </linearGradient>
                </defs>
                <path
                  d="M32 22 C32 10, 50 10, 60 22 C70 34, 88 34, 88 22 C88 10, 70 10, 60 22 C50 34, 32 34, 32 22 Z"
                  fill="none"
                  stroke="url(#infinityGold)"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
              </svg>
              <span
                aria-hidden="true"
                className="animate-infinity-glide absolute flex h-6 w-6 items-center justify-center rounded-full border border-[#C59B27]/60 bg-[#FCF9F2]/90 shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-liquid-gold" />
              </span>
            </div>

            <p className="max-w-xs text-xs font-normal tracking-wide text-[#221E1B]/85 sm:text-sm">
              Chạm &amp; lướt nhẹ tay để vén màn sương vàng
            </p>
          </div>
        </div>

        {/* Accessible Fallback CTA at bottom for elder guests / keyboard nav */}
        <div className="pointer-events-auto pb-[env(safe-area-inset-bottom,0px)]">
          <button
            type="button"
            onClick={handleInstantOpen}
            className="min-h-[44px] min-w-[44px] cursor-pointer rounded-full border border-[#C59B27]/35 bg-[#FCF9F2]/75 px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-[#6B5E52] backdrop-blur-md transition-all duration-300 hover:border-[#C59B27] hover:bg-[#FCF9F2] hover:text-[#221E1B]"
          >
            Hoặc chạm vào đây để mở thiệp ngay
          </button>
        </div>
      </div>
    </div>
  );
};
