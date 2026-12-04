import React, { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, X } from 'lucide-react';
import { GuestWish } from '../data/weddingData';

interface WishesFormContentProps {
  defaultName: string;
  wishes: GuestWish[];
  onSubmitWish: (wish: Omit<GuestWish, 'id' | 'timestamp'>) => void;
  compact?: boolean;
}

export const WishesFormContent: React.FC<WishesFormContentProps> = ({
  defaultName,
  wishes,
  onSubmitWish,
  compact = false,
}) => {
  const uid = useId();
  const [name, setName] = useState(defaultName);
  const [attendance, setAttendance] = useState<'attending' | 'unable'>('attending');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName) {
      setError('Vui lòng nhập tên của bạn.');
      return;
    }
    if (!cleanMessage) {
      setError('Vui lòng nhập lời chúc gửi đến cô dâu chú rể.');
      return;
    }
    setError(null);
    onSubmitWish({
      name: cleanName,
      attendance,
      guestsCount: attendance === 'attending' ? guestsCount : 0,
      message: cleanMessage,
    });
    setMessage('');
  };

  return (
    <div className="flex h-full flex-col">
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <input
          id={`${uid}-name`}
          name="guestName"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Tên của bạn"
          aria-label="Tên của bạn"
          className="min-h-[42px] w-full rounded-xl border border-[#525530]/25 bg-white px-3.5 py-2 font-sans text-sm text-[#000624] placeholder:text-[#7B7D68] focus:border-[#525530] focus:outline-none"
        />

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setAttendance('attending')}
            className={`min-h-[38px] cursor-pointer rounded-xl border px-3 py-1.5 font-sans text-xs font-medium transition-colors ${
              attendance === 'attending'
                ? 'border-[#525530] bg-[#525530] text-white'
                : 'border-[#525530]/25 bg-white text-[#2B3045] hover:border-[#525530]/60'
            }`}
          >
            Sẽ tham dự
          </button>
          <button
            type="button"
            onClick={() => setAttendance('unable')}
            className={`min-h-[38px] cursor-pointer rounded-xl border px-3 py-1.5 font-sans text-xs font-medium transition-colors ${
              attendance === 'unable'
                ? 'border-[#7A2230] bg-[#7A2230] text-white'
                : 'border-[#525530]/25 bg-white text-[#2B3045] hover:border-[#525530]/60'
            }`}
          >
            Chúc mừng từ xa
          </button>
        </div>

        {attendance === 'attending' && (
          <select
            id={`${uid}-guests`}
            name="guestsCount"
            value={guestsCount}
            onChange={(e) => setGuestsCount(Number(e.target.value))}
            aria-label="Số người tham dự"
            className="min-h-[40px] w-full cursor-pointer rounded-xl border border-[#525530]/25 bg-white px-3.5 py-2 font-sans text-xs font-medium text-[#000624] focus:border-[#525530] focus:outline-none"
          >
            <option value={1}>Đi 1 mình (1 khách)</option>
            <option value={2}>Đi cùng người thương (2 khách)</option>
            <option value={3}>Nhóm / Gia đình (3 khách)</option>
            <option value={4}>Gia đình (4+ khách)</option>
          </select>
        )}

        <textarea
          id={`${uid}-message`}
          name="wishMessage"
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Lời chúc của bạn dành tặng Minh Tiến & Lan Hương..."
          aria-label="Lời chúc của bạn"
          className="w-full resize-none rounded-xl border border-[#525530]/25 bg-white px-3.5 py-2.5 font-sans text-sm text-[#000624] placeholder:text-[#7B7D68] focus:border-[#525530] focus:outline-none"
        />

        {error && (
          <p role="alert" className="font-sans text-xs font-medium text-[#B42318]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#7A2230] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-[#8E2839]"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Gửi Lời Chúc</span>
        </button>
      </form>

      {/* Wishes Feed */}
      <div className="mt-5 flex-1 space-y-2.5 overflow-y-auto pr-0.5">
        {wishes.map((w) => (
          <div
            key={w.id}
            className="rounded-xl border border-[#525530]/15 bg-[#F8F5EE] px-3.5 py-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-serif text-xs font-semibold text-[#000624]">{w.name}</span>
              <span className="shrink-0 rounded-full bg-[#525530]/10 px-2 py-0.5 font-sans text-[10px] font-medium text-[#525530]">
                {w.attendance === 'attending' ? `Tham dự · ${w.guestsCount}` : 'Chúc từ xa'}
              </span>
            </div>
            <p className="mt-1 font-serif text-xs leading-relaxed text-[#2B3045]">{w.message}</p>
            <p className="mt-1 font-sans text-[10px] text-[#7B7D68]">{w.timestamp}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

interface WishesSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultName: string;
  wishes: GuestWish[];
  onSubmitWish: (wish: Omit<GuestWish, 'id' | 'timestamp'>) => void;
}

export const WishesSheetModal: React.FC<WishesSheetModalProps> = ({
  isOpen,
  onClose,
  defaultName,
  wishes,
  onSubmitWish,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Gửi lời chúc và xác nhận tham dự"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[210] flex items-end justify-center bg-[#181412]/55 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-[#FCF9F2] pt-5 shadow-2xl sm:rounded-3xl sm:pt-6"
          >
            <div className="mx-5 mb-4 flex items-center justify-between border-b border-[#525530]/15 pb-3 sm:mx-6">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#000624]">
                  Lời Chúc &amp; Tham Dự
                </h3>
                <p className="font-sans text-[11px] text-[#525530]">
                  Minh Tiến &amp; Lan Hương · 28.12.2026
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng hộp lời chúc"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-white text-[#000624] hover:bg-[#F3F3EC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 sm:px-6 sm:pb-6">
              <WishesFormContent
                defaultName={defaultName}
                wishes={wishes}
                onSubmitWish={onSubmitWish}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
