import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingData } from './data/weddingData';
import { weddingAudio } from './utils/audioEngine';
import { GoldenMistIntro } from './components/GoldenMistIntro';
import { HeroSection } from './components/HeroSection';
import { CoupleAndLoveStorySection } from './components/CoupleAndLoveStorySection';
import { DarkVelvetCountdownSection } from './components/DarkVelvetCountdownSection';
import { EditorialGallerySection } from './components/EditorialGallerySection';
import { EventsAndDressCodeSection } from './components/EventsAndDressCodeSection';
import { RsvpAndGiftSection } from './components/RsvpAndGiftSection';
import { MusicVinylDisc } from './components/MusicVinylDisc';

gsap.registerPlugin(ScrollTrigger);

function parseGuestName(): string {
  if (typeof window === 'undefined') return weddingData.defaultGuestName;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('guest');
  if (!raw) return weddingData.defaultGuestName;
  const cleaned = raw.trim().slice(0, 80);
  return cleaned.length > 0 ? cleaned : weddingData.defaultGuestName;
}

export function App() {
  const [introMounted, setIntroMounted] = useState(true);
  const [isRevealed, setIsRevealed] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const guestName = useMemo(parseGuestName, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let lenis: Lenis | null = null;
    let updateScroll: ((time: number) => void) | null = null;

    if (!reduced && isFinePointer) {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      // Lock desktop Lenis scrolling while Golden Mist Intro is covering screen
      lenis.stop();
      lenis.on('scroll', () => {
        ScrollTrigger.update();
      });

      updateScroll = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(updateScroll);
      gsap.ticker.lagSmoothing(0);
    }

    document.body.style.overflow = 'hidden';

    const handleFirstTap = () => {
      weddingAudio.unlockAndFadeIn();
    };
    window.addEventListener('pointerdown', handleFirstTap, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstTap);
      if (updateScroll) {
        gsap.ticker.remove(updateScroll);
      }
      lenis?.destroy();
      lenisRef.current = null;
      document.body.style.overflow = '';
    };
  }, []);

  const handleRevealStart = () => {
    setIsRevealed(true);
    document.body.style.overflow = '';
    lenisRef.current?.start();
    window.setTimeout(() => ScrollTrigger.refresh(), 200);
  };

  const handleRevealComplete = () => {
    setIntroMounted(false);
    ScrollTrigger.refresh();
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#FCF9F2] selection:bg-[#C59B27]/25">
      {/* Subtle archival paper grain across entire app */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* Interactive Golden Mist Wipe overlaid directly on live HeroSection */}
      {introMounted && (
        <GoldenMistIntro
          guestName={guestName}
          onRevealStart={handleRevealStart}
          onRevealComplete={handleRevealComplete}
        />
      )}

      {/* Main 6-Scene Editorial Wedding Experience */}
      <main className="w-full overflow-x-clip">
        <HeroSection guestName={guestName} isRevealed={isRevealed} />
        <CoupleAndLoveStorySection />
        <DarkVelvetCountdownSection />
        <EditorialGallerySection />
        <EventsAndDressCodeSection />
        <RsvpAndGiftSection guestName={guestName} />
      </main>

      {/* Persistent Spinning Golden Vinyl Music Controller */}
      <MusicVinylDisc />
    </div>
  );
}

export default App;
