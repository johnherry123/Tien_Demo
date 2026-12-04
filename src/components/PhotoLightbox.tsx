import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface PhotoLightboxProps {
  selectedSrc: string | null;
  onSelectSrc: (src: string | null) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  selectedSrc,
  onSelectSrc,
}) => {
  const photos = weddingData.galleryAll;
  const currentIndex = selectedSrc ? photos.findIndex((p) => p.src === selectedSrc) : -1;
  const activePhoto = currentIndex >= 0 ? photos[currentIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectSrc(null);
      if (e.key === 'ArrowLeft') {
        const prev = (currentIndex - 1 + photos.length) % photos.length;
        onSelectSrc(photos[prev].src);
      }
      if (e.key === 'ArrowRight') {
        const next = (currentIndex + 1) % photos.length;
        onSelectSrc(photos[next].src);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhoto, currentIndex, onSelectSrc, photos]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prev = (currentIndex - 1 + photos.length) % photos.length;
    onSelectSrc(photos[prev].src);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = (currentIndex + 1) % photos.length;
    onSelectSrc(photos[next].src);
  };

  return (
    <AnimatePresence>
      {activePhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Trình xem ảnh cưới"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => onSelectSrc(null)}
          className="fixed inset-0 z-[220] flex items-center justify-center bg-[#14110F]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => onSelectSrc(null)}
            aria-label="Đóng ảnh"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-black/75 sm:right-8 sm:top-8"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Ảnh trước"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-black/75 sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Ảnh tiếp theo"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white hover:bg-black/75 sm:right-8"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <motion.div
            key={activePhoto.id}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88dvh] max-w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#1D1815] p-2 shadow-2xl sm:max-w-3xl"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[75dvh] w-auto max-w-full rounded-xl object-contain"
            />
            <div className="flex items-center justify-between px-3 py-2.5 text-white">
              <p className="font-serif text-sm">{activePhoto.caption}</p>
              <span className="font-sans text-xs text-white/70">
                {currentIndex + 1} / {photos.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
