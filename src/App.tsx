import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ChevronDown,
  ChevronUp,
  Disc3,
  Heart,
  Pause,
  Play,
  RefreshCw,
  Share2,
  VolumeX,
} from 'lucide-react';
import {
  BrideTimeVariant,
  getBrideTimeSlot,
  GuestWish,
  weddingData,
} from './data/weddingData';
import { weddingAudio } from './utils/audioEngine';
import {
  fetchRemoteWishes,
  isRemoteWishesConfigured,
  readLocalWishes,
  submitWishWithSync,
} from './services/wishesApi';
import { CoverGate } from './components/CoverGate';
import { HeroEnvelopeSection } from './components/HeroEnvelopeSection';
import { CountdownSection } from './components/CountdownSection';
import { CouplePortraitsSection } from './components/CouplePortraitsSection';
import { JustMarriedBanner } from './components/JustMarriedBanner';
import { FormalInvitationSection } from './components/FormalInvitationSection';
import { ScheduleCardsSection } from './components/ScheduleCardsSection';
import { OurLoveGallerySection } from './components/OurLoveGallerySection';
import { CalendarSaveDateSection } from './components/CalendarSaveDateSection';
import { ThankYouClosingSection } from './components/ThankYouClosingSection';
import { FloatingActionControls } from './components/FloatingActionControls';
import { WishesFormContent, WishesSheetModal } from './components/WishesSheetModal';
import { PhotoLightbox } from './components/PhotoLightbox';

const MIN_WISH_CHARS = 1;

interface FloatingHeart {
  id: number;
  left: number;
  delay: number;
  size: number;
}

function parseGuestName(): string {
  if (typeof window === 'undefined') return weddingData.defaultGuestName;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('guest');
  if (!raw) return weddingData.defaultGuestName;
  const cleaned = raw.trim().slice(0, 80);
  return cleaned.length > 0 ? cleaned : weddingData.defaultGuestName;
}

function parseBrideTimeVariant(): BrideTimeVariant {
  if (typeof window === 'undefined') return '1';
  const checkSegments = (queryStr: string | undefined): BrideTimeVariant | null => {
    if (!queryStr) return null;
    for (const rawPart of queryStr.split('&')) {
      const part = decodeURIComponent(rawPart).trim().toLowerCase();
      if (part === '=2' || part === '2' || part === 'bride=2' || part === 'nhagai=2') {
        return '2';
      }
      if (part === '=1' || part === '1' || part === 'bride=1' || part === 'nhagai=1') {
        return '1';
      }
    }
    return null;
  };

  const fromSearch = checkSegments(window.location.search.replace(/^\?/, ''));
  if (fromSearch) return fromSearch;
  const fromHash = checkSegments(window.location.hash.split('?')[1]);
  return fromHash ?? '1';
}

export function App() {
  const guestName = useMemo(parseGuestName, []);
  const [brideVariant, setBrideVariant] = useState<BrideTimeVariant>(parseBrideTimeVariant);
  const brideTime = useMemo(() => getBrideTimeSlot(brideVariant), [brideVariant]);
  const [coverOpen, setCoverOpen] = useState(true);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(() => weddingAudio.getIsPlaying());
  const [isWishesOpen, setIsWishesOpen] = useState(false);
  const [selectedPhotoSrc, setSelectedPhotoSrc] = useState<string | null>(null);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeart[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const remoteConfigured = isRemoteWishesConfigured();
  const [wishes, setWishes] = useState<GuestWish[]>(readLocalWishes);
  const [isLoadingWishes, setIsLoadingWishes] = useState(remoteConfigured);

  const scrollColRef = useRef<HTMLDivElement>(null);
  const autoScrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    return weddingAudio.subscribe(setIsPlayingMusic);
  }, []);

  useEffect(() => {
    const syncVariantFromUrl = () => setBrideVariant(parseBrideTimeVariant());
    window.addEventListener('popstate', syncVariantFromUrl);
    window.addEventListener('hashchange', syncVariantFromUrl);
    return () => {
      window.removeEventListener('popstate', syncVariantFromUrl);
      window.removeEventListener('hashchange', syncVariantFromUrl);
    };
  }, []);

  // Lock body scroll while cover gate is open
  useEffect(() => {
    document.body.style.overflow = coverOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [coverOpen]);

  // Gentle cinema auto-scroll loop (pauses cleanly on user scroll/touch)
  useEffect(() => {
    if (!isAutoScrolling || coverOpen) {
      if (autoScrollRafRef.current !== null) {
        window.cancelAnimationFrame(autoScrollRafRef.current);
        autoScrollRafRef.current = null;
      }
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsAutoScrolling(false);
      return;
    }

    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const desktopCol = scrollColRef.current;
      const isDesktopBoxScroll =
        desktopCol && desktopCol.scrollHeight > desktopCol.clientHeight + 20;

      if (isDesktopBoxScroll && desktopCol) {
        if (desktopCol.scrollTop + desktopCol.clientHeight >= desktopCol.scrollHeight - 2) {
          setIsAutoScrolling(false);
          return;
        }
        desktopCol.scrollTop += speedPxPerSec * dt;
      } else {
        const doc = document.documentElement;
        if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) {
          setIsAutoScrolling(false);
          return;
        }
        window.scrollBy(0, speedPxPerSec * dt);
      }

      autoScrollRafRef.current = window.requestAnimationFrame(step);
    };

    autoScrollRafRef.current = window.requestAnimationFrame(step);

    const stopOnUserInput = () => {
      setIsAutoScrolling(false);
    };

    window.addEventListener('wheel', stopOnUserInput, { passive: true });
    window.addEventListener('touchstart', stopOnUserInput, { passive: true });

    return () => {
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
      if (autoScrollRafRef.current !== null) {
        window.cancelAnimationFrame(autoScrollRafRef.current);
        autoScrollRafRef.current = null;
      }
    };
  }, [isAutoScrolling, coverOpen]);

  const refreshWishes = useCallback(async () => {
    if (!isRemoteWishesConfigured()) return;
    setIsLoadingWishes(true);
    try {
      const remoteList = await fetchRemoteWishes();
      if (remoteList) {
        setWishes(remoteList);
      }
    } catch {
      // Keep cached wishes silently if offline
    } finally {
      setIsLoadingWishes(false);
    }
  }, []);

  useEffect(() => {
    void refreshWishes();
  }, [refreshWishes]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const handleOpenInvitation = () => {
    weddingAudio.unlockAndFadeIn();
    setCoverOpen(false);
    setIsAutoScrolling(true);
  };

  const handleBurstHearts = useCallback(() => {
    const baseId = Date.now();
    const batch: FloatingHeart[] = Array.from({ length: 10 }, (_, idx) => ({
      id: baseId + idx,
      left: 14 + Math.random() * 72,
      delay: idx * 70,
      size: 18 + Math.round(Math.random() * 14),
    }));
    setFloatingHearts((prev) => [...prev.slice(-18), ...batch]);
    window.setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => h.id < baseId));
    }, 2600);
  }, []);

  const handleSubmitWish = useCallback(
    async (newWishInput: Omit<GuestWish, 'id' | 'timestamp'>): Promise<boolean> => {
      if (newWishInput.message.trim().length < MIN_WISH_CHARS) return false;

      let syncedRemote = false;
      try {
        const result = await submitWishWithSync(newWishInput, wishes);
        setWishes(result.wishes);
        syncedRemote = result.syncedRemote;
      } catch {
        // Optimistic wish was already persisted locally in submitWishWithSync; reload local
        setWishes(readLocalWishes());
      }

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        void confetti({
          particleCount: 36,
          spread: 75,
          origin: { y: 0.65 },
          colors: ['#525530', '#C43449', '#D4AF37', '#F5EFE4'],
        });
      }
      handleBurstHearts();
      showToast(
        syncedRemote
          ? 'Đã gửi lời chúc lên sổ cưới trực tuyến của Minh Tiến & Lan Hương!'
          : 'Cảm ơn bạn đã gửi lời chúc phúc tới Minh Tiến & Lan Hương!'
      );
      return true;
    },
    [handleBurstHearts, showToast, wishes]
  );

  const handleCopyShareLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Đã sao chép đường link thiệp cưới!');
    } catch {
      showToast('Hãy sao chép đường link trên thanh địa chỉ trình duyệt.');
    }
  };

  const scrollDesktopColumn = (delta: number) => {
    setIsAutoScrolling(false);
    if (scrollColRef.current && scrollColRef.current.scrollHeight > scrollColRef.current.clientHeight) {
      scrollColRef.current.scrollBy({ top: delta, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: delta, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#000624]">
      {/* Splash Cover Gate */}
      {coverOpen && <CoverGate guestName={guestName} onOpen={handleOpenInvitation} />}

      {/* Floating Heart Burst Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[225] overflow-hidden" aria-hidden="true">
        {floatingHearts.map((h) => (
          <Heart
            key={h.id}
            className="animate-float-heart absolute bottom-16 fill-[#C43449] text-[#C43449] drop-shadow-sm"
            style={{
              left: `${h.left}%`,
              width: `${h.size}px`,
              height: `${h.size}px`,
              animationDelay: `${h.delay}ms`,
            }}
          />
        ))}
      </div>

      {/* Responsive Desktop 3-Zone Editorial Shell / Mobile Single 1:1 Canvas */}
      <div className="mx-auto flex min-h-screen max-w-[1320px] items-stretch justify-center lg:gap-5 lg:px-6 lg:py-5">
        {/* Left Subtle Event Summary Panel (Desktop Only, Matching Cinelove Layout Without Ads) */}
        <aside className="hidden w-[225px] shrink-0 flex-col justify-between py-4 xl:flex">
          <div className="rounded-2xl border border-[#EBEDED] bg-white p-4 shadow-xs">
            <img
              src={weddingData.hero.thumbImage}
              alt="Nguyễn Minh Tiến và Phạm Lan Hương"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
            <p className="mt-3 font-sans text-[13px] font-semibold leading-snug text-[#000624]">
              Thiệp mời · {weddingData.groom.shortName} &amp; {weddingData.bride.shortName}
            </p>
            <p className="mt-1.5 font-serif text-xs text-[#2B3045]">
              Lễ Thành Hôn · 12:00
              <br />
              Thứ Hai, 28.12.2026
            </p>
            <div className="mt-3 border-t border-[#EBEDED] pt-2.5">
              <p className="font-sans text-[11px] font-medium text-[#525530]">
                Tư Gia Nhà Gái · Tiệc {brideTime.shortLabel} (27.12)
              </p>
              <p className="mt-0.5 font-serif text-[11px] leading-relaxed text-[#2B3045]">
                {weddingData.bride.address}
              </p>
              <a
                href={weddingData.bride.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-sans text-[11px] font-medium text-[#525530] underline underline-offset-2 transition hover:text-[#684C29]"
              >
                Xem bản đồ Nhà Gái ↗
              </a>
            </div>
            <div className="mt-3 border-t border-[#EBEDED] pt-2.5">
              <p className="font-sans text-[11px] font-medium text-[#525530]">
                Tư Gia Nhà Trai · Tiệc 18:00 (27.12)
              </p>
              <p className="mt-0.5 font-serif text-[11px] leading-relaxed text-[#2B3045]">
                {weddingData.groom.address}
              </p>
              <a
                href={weddingData.groom.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-sans text-[11px] font-medium text-[#525530] underline underline-offset-2 transition hover:text-[#684C29]"
              >
                Xem bản đồ Nhà Trai ↗
              </a>
            </div>
          </div>

          <p className="px-2 font-serif text-xs italic text-[#525530]/75">
            {weddingData.monogram} · 28.12.2026
          </p>
        </aside>

        {/* Center Wedding Invitation Card Column (390px Base Scaled via --u -> 500px on Desktop) */}
        <main
          ref={scrollColRef}
          className="isolate relative z-0 w-full bg-white md:mx-auto md:w-[430px] lg:mx-0 lg:h-[calc(100dvh-2.5rem)] lg:w-[508px] lg:shrink-0 lg:overflow-y-auto lg:overflow-x-hidden lg:rounded-[16px] lg:shadow-[0_0_0_1px_rgba(22,24,35,0.06),0_12px_36px_rgba(22,24,35,0.12)]"
        >
          <div className="isolate relative z-0 mx-auto w-[calc(390*var(--u))] overflow-hidden bg-white">
            <HeroEnvelopeSection onOpenPhoto={setSelectedPhotoSrc} />
            <CountdownSection />
            <CouplePortraitsSection onOpenPhoto={setSelectedPhotoSrc} />
            <JustMarriedBanner onOpenPhoto={setSelectedPhotoSrc} />
            <FormalInvitationSection />
            <ScheduleCardsSection brideVariant={brideVariant} />
            <OurLoveGallerySection onOpenPhoto={setSelectedPhotoSrc} />
            <CalendarSaveDateSection />
            <ThankYouClosingSection onOpenPhoto={setSelectedPhotoSrc} />
          </div>
        </main>

        {/* Desktop Quick Controls Rail */}
        <div className="hidden flex-col items-center justify-center gap-3 py-4 lg:flex">
          <button
            type="button"
            onClick={() => weddingAudio.togglePlayback()}
            aria-label={isPlayingMusic ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
            title={isPlayingMusic ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-[#1C1B18] text-[#F5E7B8] shadow-sm transition-transform hover:scale-105"
          >
            {isPlayingMusic ? (
              <Disc3 className="disc-spinning h-5 w-5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsAutoScrolling((v) => !v)}
            aria-label={isAutoScrolling ? 'Tạm dừng cuộn tự động' : 'Bật cuộn tự động'}
            title={isAutoScrolling ? 'Tạm dừng cuộn tự động' : 'Tự động cuộn thiệp'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-white text-[#7A2230] shadow-xs hover:bg-[#F3F3EC]"
          >
            {isAutoScrolling ? (
              <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => scrollDesktopColumn(-340)}
            aria-label="Cuộn lên"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-white text-[#525530] shadow-xs hover:bg-[#F3F3EC]"
          >
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollDesktopColumn(340)}
            aria-label="Cuộn xuống"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-white text-[#525530] shadow-xs hover:bg-[#F3F3EC]"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleBurstHearts}
            aria-label="Thả tim chúc mừng"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#7A2230]/25 bg-white text-[#7A2230] shadow-sm transition-transform hover:scale-105"
          >
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleCopyShareLink}
            aria-label="Sao chép link thiệp"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-white text-[#525530] shadow-sm transition-transform hover:scale-105"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Right Desktop Guestbook & RSVP Sidebar */}
        <aside className="hidden h-[calc(100dvh-2.5rem)] w-[350px] shrink-0 flex-col rounded-[26px] border border-[#525530]/15 bg-[#FCF9F2] p-5 shadow-[0_18px_45px_-20px_rgba(32,34,15,0.16)] lg:flex">
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#525530]/15 pb-3">
            <div className="min-w-0">
              <h2 className="font-display text-[1.45rem] font-medium leading-tight text-[#000624]">
                Lời Chúc &amp; Tham Dự
              </h2>
              <p className="mt-0.5 font-sans text-[11px] text-[#525530]">
                {wishes.length} lời chúc đã gửi
                {remoteConfigured ? ' · Đồng bộ Google Sheets' : ''}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {remoteConfigured && (
                <button
                  type="button"
                  onClick={() => void refreshWishes()}
                  disabled={isLoadingWishes}
                  aria-label="Làm mới lời chúc"
                  title="Làm mới lời chúc"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-white text-[#525530] hover:bg-[#F3F3EC] disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isLoadingWishes ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              )}
              <Heart className="h-4 w-4 fill-[#7A2230] text-[#7A2230]" aria-hidden="true" />
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden">
            <WishesFormContent
              defaultName={guestName !== weddingData.defaultGuestName ? guestName : ''}
              wishes={wishes}
              onSubmitWish={handleSubmitWish}
              isLoadingWishes={isLoadingWishes}
              compact
            />
          </div>
        </aside>
      </div>

      {/* Floating Auto-Scroll, Music Disc & Mobile Bottom Action Bar */}
      {!coverOpen && (
        <FloatingActionControls
          isPlaying={isPlayingMusic}
          isAutoScrolling={isAutoScrolling}
          onTogglePlay={() => weddingAudio.togglePlayback()}
          onToggleAutoScroll={() => setIsAutoScrolling((v) => !v)}
          onOpenWishes={() => setIsWishesOpen(true)}
          onHeartBurst={handleBurstHearts}
        />
      )}

      {/* Mobile Wishes & RSVP Sheet */}
      <WishesSheetModal
        isOpen={isWishesOpen}
        onClose={() => setIsWishesOpen(false)}
        defaultName={guestName !== weddingData.defaultGuestName ? guestName : ''}
        wishes={wishes}
        onSubmitWish={handleSubmitWish}
        isLoadingWishes={isLoadingWishes}
        remoteConnected={remoteConfigured}
        onRefreshWishes={() => void refreshWishes()}
      />

      {/* Fullscreen Photo Gallery Lightbox */}
      <PhotoLightbox selectedSrc={selectedPhotoSrc} onSelectSrc={setSelectedPhotoSrc} />

      {/* Notification Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-5 z-[230] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full bg-[#000624]/92 px-5 py-2.5 text-center font-sans text-xs font-medium text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
