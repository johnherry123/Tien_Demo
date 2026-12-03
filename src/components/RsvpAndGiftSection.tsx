import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Gift, Heart, Send, X } from 'lucide-react';
import { BankAccount, GuestWish, weddingData } from '../data/weddingData';

const STORAGE_KEY = 'tienhuong_wedding_wishes_v1';

interface RsvpAndGiftSectionProps {
  guestName: string;
}

export const RsvpAndGiftSection: React.FC<RsvpAndGiftSectionProps> = ({ guestName }) => {
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestWish[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback safely to defaults
    }
    return [...weddingData.initialWishes];
  });

  const [nameInput, setNameInput] = useState(() =>
    guestName !== weddingData.defaultGuestName ? guestName : ''
  );
  const [attendance, setAttendance] = useState<'attending' | 'unable'>('attending');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [messageInput, setMessageInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [activeAccountTab, setActiveAccountTab] = useState<'bride' | 'groom'>('bride');
  const [qrFailed, setQrFailed] = useState<Record<string, boolean>>({});
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const giftButtonRef = useRef<HTMLButtonElement>(null);
  const closeModalButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isGiftModalOpen) return;
    closeModalButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsGiftModalOpen(false);
        giftButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isGiftModalOpen]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const fireGoldLeafConfetti = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const goldPalette = ['#8A6623', '#D4AF37', '#FFF6D6', '#C59B27', '#EFE3C8'];

    const launchWave = (originX: number, angle: number) => {
      void confetti({
        particleCount: 28,
        angle,
        spread: 58,
        startVelocity: 26,
        decay: 0.94,
        gravity: 0.42, // Slow, graceful falling gold leaf
        drift: 0.15,
        ticks: 260,
        scalar: 0.95,
        colors: goldPalette,
        shapes: ['square', 'circle'],
        origin: { x: originX, y: 0.65 },
        disableForReducedMotion: true,
      });
    };

    launchWave(0.25, 62);
    launchWave(0.75, 118);
    window.setTimeout(() => {
      void confetti({
        particleCount: 34,
        spread: 95,
        startVelocity: 22,
        gravity: 0.36,
        decay: 0.95,
        ticks: 280,
        scalar: 0.85,
        colors: goldPalette,
        origin: { x: 0.5, y: 0.45 },
        disableForReducedMotion: true,
      });
    }, 180);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const cleanMsg = messageInput.trim();

    if (!cleanName) {
      setFormError('Vui lòng nhập tên của Quý Khách trước khi gửi.');
      return;
    }
    if (!cleanMsg) {
      setFormError('Hãy gửi gắm đôi lời chúc phúc dành tặng cô dâu và chú rể nhé.');
      return;
    }

    setFormError(null);
    const newWish: GuestWish = {
      id: `wish-${Date.now()}`,
      name: cleanName,
      attendance,
      guestsCount: attendance === 'attending' ? guestsCount : 0,
      message: cleanMsg,
      timestamp: 'Vừa xong',
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated.slice(0, 30)));
    } catch {
      // Ignore storage quota errors
    }

    setMessageInput('');
    setSubmittedNotice(true);
    fireGoldLeafConfetti();
    showToast('Cảm ơn Quý Khách! Lời chúc vàng son đã được lưu vào sổ lưu bút.');

    window.setTimeout(() => setSubmittedNotice(false), 4000);
  };

  const handleCopyAccount = async (acc: BankAccount) => {
    const rawNumber = acc.accountNumber.replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(rawNumber);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = rawNumber;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    setCopiedAccount(acc.id);
    showToast(`Đã sao chép số tài khoản ${acc.bankShort}: ${acc.accountNumber}`);
    window.setTimeout(() => setCopiedAccount(null), 2200);
  };

  const selectedBank =
    weddingData.bankAccounts.find((b) => b.id === activeAccountTab) ??
    weddingData.bankAccounts[0];

  return (
    <section
      aria-label="Xác nhận tham dự, sổ lưu bút và quà mừng cưới"
      className="relative bg-[#FCF9F2] px-5 pb-28 pt-20 sm:px-8 sm:pb-24 sm:pt-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col items-center text-center sm:mb-16">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#825C18]">
            RSVP · Sổ Lưu Bút Vàng
          </span>
          <h2 className="font-display text-3xl font-normal leading-[1.18] text-[#221E1B] sm:text-5xl">
            Phản Hồi &amp; <span className="italic text-[#825C18]">Lời Chúc Phúc</span>
          </h2>
          <p className="mt-3 max-w-md text-sm font-normal leading-relaxed text-[#5C5045]">
            Sự hiện diện của Quý Khách là niềm vinh hạnh trân quý nhất trong ngày trọng đại của chúng tôi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Minimalist Hairline RSVP Form */}
          <div className="min-w-0 lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#C59B27]/35 bg-[#F4EFE6]/75 p-5 shadow-[0_22px_55px_-20px_rgba(34,30,27,0.12)] sm:p-9"
            >
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6623]"
                  >
                    Họ và Tên Quý Khách
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Ví dụ: Anh Minh & Gia đình"
                    className="w-full border-b border-[#C59B27]/50 bg-transparent px-1 py-2.5 text-base text-[#221E1B] placeholder:text-[#6B5E52]/55 transition-colors focus:border-[#8A6623] focus:outline-none"
                  />
                </div>

                {/* Attendance Choice */}
                <div>
                  <span className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6623]">
                    Xác Nhận Tham Dự
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance('attending')}
                      className={`min-h-[44px] cursor-pointer rounded-full border px-3 py-2 text-[11px] font-medium transition-all sm:px-4 sm:text-xs ${
                        attendance === 'attending'
                          ? 'border-[#C59B27] bg-liquid-gold text-[#14110F] font-semibold shadow-sm'
                          : 'border-[#C59B27]/35 bg-[#FCF9F2]/75 text-[#5C5045] hover:border-[#C59B27]'
                      }`}
                    >
                      Sẽ Tham Dự
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('unable')}
                      className={`min-h-[44px] cursor-pointer rounded-full border px-3 py-2 text-[11px] font-medium transition-all sm:px-4 sm:text-xs ${
                        attendance === 'unable'
                          ? 'border-[#8A6623] bg-[#221E1B] text-[#FAF5EB]'
                          : 'border-[#C59B27]/35 bg-[#FCF9F2]/75 text-[#5C5045] hover:border-[#C59B27]'
                      }`}
                    >
                      Gửi Lời Chúc Từ Xa
                    </button>
                  </div>
                </div>

                {/* Guest Count */}
                {attendance === 'attending' && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6623]"
                    >
                      Số Lượng Khách Tham Dự
                    </label>
                    <select
                      id="rsvp-guests"
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Number(e.target.value))}
                      className="min-h-[44px] w-full cursor-pointer border-b border-[#C59B27]/50 bg-transparent px-1 py-2 text-sm text-[#221E1B] focus:border-[#8A6623] focus:outline-none"
                    >
                      <option value={1}>1 Khách</option>
                      <option value={2}>2 Khách</option>
                      <option value={3}>3 Khách</option>
                      <option value={4}>4 Khách (Gia đình)</option>
                    </select>
                  </div>
                )}

                {/* Wish Message */}
                <div>
                  <label
                    htmlFor="rsvp-wish"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6623]"
                  >
                    Lời Chúc Trân Quý
                  </label>
                  <textarea
                    id="rsvp-wish"
                    rows={3}
                    value={messageInput}
                    onChange={(e) => {
                      setMessageInput(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Viết đôi dòng gửi tặng Minh Tiến & Lan Hương..."
                    className="w-full resize-none border-b border-[#C59B27]/50 bg-transparent px-1 py-2 text-sm leading-relaxed text-[#221E1B] placeholder:text-[#6B5E52]/55 transition-colors focus:border-[#8A6623] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
                    {formError}
                  </p>
                )}

                {submittedNotice && (
                  <p className="text-xs font-medium text-[#8A6623]">
                    Lời chúc của Quý Khách đã được hiển thị trên bảng vàng bên cạnh.
                  </p>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-liquid-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#14110F] shadow-[0_12px_28px_rgba(197,155,39,0.28)] transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Gửi Lời Chúc</span>
                  </button>

                  <button
                    ref={giftButtonRef}
                    type="button"
                    onClick={() => setIsGiftModalOpen(true)}
                    className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C59B27]/60 bg-[#FCF9F2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#221E1B] transition-all duration-300 hover:border-[#8A6623] hover:shadow-[0_10px_24px_rgba(197,155,39,0.16)]"
                  >
                    <Gift className="h-4 w-4 text-[#8A6623]" aria-hidden="true" />
                    <span>Gửi Quà Mừng Cưới</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right: Smooth Gliding Wishes Stream */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between px-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A6623]">
                Dải Lời Chúc ({wishes.length})
              </span>
              <Heart className="h-4 w-4 text-[#C59B27]" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-4 lg:max-h-[460px] lg:overflow-y-auto lg:pr-1">
              <AnimatePresence initial={false}>
                {wishes.map((wish) => (
                  <motion.article
                    key={wish.id}
                    layout
                    initial={{ opacity: 0, y: -14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl border border-[#C59B27]/30 bg-[#FCF9F2] p-5 shadow-[0_12px_30px_-18px_rgba(34,30,27,0.12)]"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[#221E1B]">
                        {wish.name}
                      </h3>
                      <span className="shrink-0 rounded-full border border-[#C59B27]/35 bg-[#F4EFE6] px-2.5 py-0.5 text-[10px] font-medium text-[#8A6623]">
                        {wish.attendance === 'attending'
                          ? `Tham dự · ${wish.guestsCount} khách`
                          : 'Chúc phúc từ xa'}
                      </span>
                    </div>
                    <p className="text-sm font-normal leading-relaxed text-[#5C5045]">
                      &ldquo;{wish.message}&rdquo;
                    </p>
                    <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#5C5045]/80">
                      {wish.timestamp}
                    </p>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Luxury Editorial Footer */}
        <footer className="mt-20 border-t border-[#C59B27]/30 pt-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#C59B27]/45 bg-[#F4EFE6]">
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#825C18]">
              {weddingData.monogram}
            </span>
          </div>
          <p className="font-display text-3xl font-semibold italic tracking-wide text-[#221E1B] sm:text-4xl">
            {weddingData.groom.shortName} <span className="font-script not-italic text-[#825C18]">&amp;</span>{' '}
            {weddingData.bride.shortName}
          </p>
          <p className="mt-2 break-words text-xs font-medium uppercase tracking-[0.12em] text-[#5C5045] sm:tracking-[0.22em]">
            {weddingData.hero.dateDisplay} · {weddingData.hashtag}
          </p>
          <p className="mt-4 text-xs font-normal text-[#5C5045]">
            Cảm ơn Quý Khách đã trở thành một phần ký ức vàng son của chúng tôi.
          </p>
        </footer>
      </div>

      {/* VIP Gold-Foiled Wedding Gift Modal */}
      <AnimatePresence>
        {isGiftModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Hộp quà mừng cưới VIP"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14110F]/80 p-4 backdrop-blur-md"
            onClick={() => {
              setIsGiftModalOpen(false);
              giftButtonRef.current?.focus();
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#C59B27]/65 bg-gradient-to-b from-[#1D1815] via-[#14110F] to-[#1A1512] p-5 text-[#FAF5EB] shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:p-8"
            >
              {/* Inner VIP Foil Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-2xl border border-[#D4AF37]/25"
              />

              <button
                ref={closeModalButtonRef}
                type="button"
                aria-label="Đóng hộp quà mừng cưới"
                onClick={() => {
                  setIsGiftModalOpen(false);
                  giftButtonRef.current?.focus();
                }}
                className="relative z-10 ml-auto flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/40 bg-[#1D1815] text-[#FAF5EB] transition-colors hover:border-[#D4AF37]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative z-10 -mt-6 text-center">
                <span className="mb-1 inline-block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
                  VIP Wedding Gift
                </span>
                <h3 className="font-display text-3xl font-normal text-liquid-gold-bright">
                  Hộp Quà Mừng Cưới
                </h3>
                <p className="mt-1.5 text-xs font-light text-[#E7D9BE]/75">
                  Mọi tấm lòng trân quý của Quý Khách là lời chúc phúc tuyệt vời nhất.
                </p>

                {/* Switch Bride / Groom Account */}
                <div className="mt-5 grid grid-cols-2 gap-2 rounded-full border border-[#C59B27]/30 bg-[#14110F]/80 p-1">
                  {weddingData.bankAccounts.map((acc) => {
                    const active = acc.id === selectedBank.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => setActiveAccountTab(acc.id)}
                        className={`min-h-[40px] cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? 'bg-liquid-gold text-[#14110F] font-semibold'
                            : 'text-[#E7D9BE]/80 hover:text-[#FFF6D6]'
                        }`}
                      >
                        {acc.ownerRole}
                      </button>
                    );
                  })}
                </div>

                {/* QR Frame & Bank Details */}
                <div className="mt-5 rounded-2xl border border-[#C59B27]/35 bg-[#FCF9F2] p-4 text-[#221E1B]">
                  <div className="mx-auto mb-3 flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl border border-[#C59B27]/30 bg-white p-2 sm:h-48 sm:w-48">
                    {!qrFailed[selectedBank.id] ? (
                      <img
                        src={selectedBank.qrPayload}
                        alt={`Mã QR ${selectedBank.ownerRole} - ${selectedBank.accountHolder}`}
                        onError={() =>
                          setQrFailed((prev) => ({ ...prev, [selectedBank.id]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center px-3 text-center">
                        <span className="font-display text-2xl font-semibold text-liquid-gold">
                          {selectedBank.bankShort}
                        </span>
                        <span className="mt-1 text-[11px] font-medium text-[#6B5E52]">
                          Chuyển khoản nhanh bằng số tài khoản bên dưới
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A6623]">
                    {selectedBank.bankName}
                  </p>
                  <p className="mt-1 font-display text-xl font-bold text-[#221E1B]">
                    {selectedBank.accountHolder}
                  </p>
                  <p className="mt-0.5 text-base font-semibold tracking-[0.12em] text-[#221E1B]">
                    {selectedBank.accountNumber}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyAccount(selectedBank)}
                  className="mt-5 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-liquid-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#14110F] shadow-[0_12px_28px_rgba(212,175,55,0.28)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {copiedAccount === selectedBank.id ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Đã Sao Chép Số Tài Khoản</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Sao Chép Số Tài Khoản ({selectedBank.bankShort})</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elegant Champagne Floating Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#C59B27]/65 bg-[#14110F]/95 px-5 py-3 text-center text-xs font-medium text-[#FFF6D6] shadow-2xl backdrop-blur-md"
          >
            <Check className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
