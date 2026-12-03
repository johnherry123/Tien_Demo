import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryPhoto, weddingData } from '../data/weddingData';

interface TiltCardProps {
  photo: GalleryPhoto;
  onSelect: (photo: GalleryPhoto) => void;
  className?: string;
}

const FoilTiltGalleryCard: React.FC<TiltCardProps> = ({ photo, onSelect, className = '' }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const radiusClass =
    photo.frame === 'arch'
      ? 'rounded-t-[200px] rounded-b-[18px]'
      : 'rounded-2xl';

  const aspectClass =
    photo.frame === 'landscape'
      ? 'aspect-[4/3]'
      : photo.frame === 'arch'
      ? 'aspect-[3/4]'
      : 'aspect-[4/5]';

  return (
    <motion.button
      type="button"
      layoutId={`gallery-card-${photo.id}`}
      onClick={() => onSelect(photo)}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`Phóng to ảnh ${photo.title}`}
      className={`group relative block w-full cursor-pointer text-left ${className}`}
    >
      <div
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: hovered ? 'transform 120ms ease-out' : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`relative w-full overflow-hidden border border-[#C59B27]/35 bg-[#F4EFE6] p-2 shadow-[0_18px_45px_-18px_rgba(34,30,27,0.16)] transition-shadow duration-300 hover:border-[#C59B27]/75 hover:shadow-[0_24px_60px_-16px_rgba(197,155,39,0.28)] ${radiusClass}`}
      >
        <div className={`relative w-full overflow-hidden ${aspectClass} ${radiusClass}`}>
          <img
            src={photo.src}
            alt={photo.title}
            loading="lazy"
            className={`h-full w-full object-cover ${photo.focalPoint} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
          />

          {/* Metallic Foil Specular Glint on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255, 246, 214, 0.28), rgba(212, 175, 55, 0.08) 45%, transparent 75%)`,
            }}
          />

          {/* Bottom Caption Scrim */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#221E1B]/75 via-[#221E1B]/25 to-transparent p-4 pt-12">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFF6D6]/85">
                {photo.subtitle}
              </p>
              <p className="font-display text-lg font-medium text-[#FCF9F2] sm:text-xl">
                {photo.title}
              </p>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF6D6]/40 bg-[#221E1B]/45 text-[#FFF6D6] backdrop-blur-sm">
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
};

export const EditorialGallerySection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const openerRef = React.useRef<HTMLElement | null>(null);

  const selectedIndex = weddingData.gallery.findIndex((g) => g.id === selectedId);
  const selectedPhoto = selectedIndex >= 0 ? weddingData.gallery[selectedIndex] : null;

  const handleOpen = (photo: GalleryPhoto) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setSelectedId(photo.id);
  };

  const handleClose = useCallback(() => {
    setSelectedId(null);
    window.requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  const handlePrev = useCallback(() => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + weddingData.gallery.length) % weddingData.gallery.length;
    setSelectedId(weddingData.gallery[prevIdx].id);
  }, [selectedIndex]);

  const handleNext = useCallback(() => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % weddingData.gallery.length;
    setSelectedId(weddingData.gallery[nextIdx].id);
  }, [selectedIndex]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPhoto, handleClose, handlePrev, handleNext]);

  const g = weddingData.gallery;

  return (
    <section
      aria-label="Album ảnh nghệ thuật Haute Couture"
      className="relative bg-[#FCF9F2] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center text-center sm:mb-20">
          <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#825C18] sm:tracking-[0.28em]">
            Bộ Sưu Tập Ảnh · Édition Limitée
          </span>
          <h2 className="font-display text-3xl font-normal leading-[1.18] text-[#221E1B] sm:text-5xl">
            Khung Hình <span className="italic text-[#825C18]">Vàng Son</span>
          </h2>
          <p className="mt-3 max-w-md text-sm font-normal leading-relaxed text-[#5C5045]">
            Chạm vào từng tác phẩm để chiêm ngưỡng toàn cảnh bộ ảnh cưới được thực hiện theo phong cách tạp chí cổ điển.
          </p>
        </div>

        {/* Editorial Asymmetric Grid: Balanced 2-col on tablet (sm), editorial 12-col on desktop (lg) */}
        <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-12 lg:gap-7">
          <div className="min-w-0 lg:col-span-4">
            <FoilTiltGalleryCard photo={g[0]} onSelect={handleOpen} />
          </div>
          <div className="min-w-0 lg:col-span-4 lg:mt-10">
            <FoilTiltGalleryCard photo={g[1]} onSelect={handleOpen} />
          </div>
          <div className="contents lg:col-span-4 lg:flex lg:flex-col lg:gap-7">
            <FoilTiltGalleryCard photo={g[2]} onSelect={handleOpen} />
            <FoilTiltGalleryCard photo={g[3]} onSelect={handleOpen} />
          </div>
          <div className="min-w-0 lg:col-span-6">
            <FoilTiltGalleryCard photo={g[4]} onSelect={handleOpen} />
          </div>
          <div className="min-w-0 lg:col-span-6 lg:mt-8">
            <FoilTiltGalleryCard photo={g[5]} onSelect={handleOpen} />
          </div>
        </div>
      </div>

      {/* Seamless Shared-Element Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Xem ảnh ${selectedPhoto.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14110F]/92 p-4 backdrop-blur-md sm:p-8"
            onClick={handleClose}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Đóng trình xem ảnh"
              className="absolute right-4 top-4 z-10 flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/50 bg-[#1D1815]/80 text-[#FAF5EB] transition-colors hover:border-[#D4AF37] hover:text-[#FFF6D6] sm:right-8 sm:top-8"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Ảnh trước"
              className="absolute left-3 top-1/2 z-10 flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/40 bg-[#1D1815]/75 text-[#FAF5EB] transition-colors hover:border-[#D4AF37] sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Ảnh tiếp theo"
              className="absolute right-3 top-1/2 z-10 flex min-h-[44px] min-w-[44px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/40 bg-[#1D1815]/75 text-[#FAF5EB] transition-colors hover:border-[#D4AF37] sm:right-8"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              layoutId={`gallery-card-${selectedPhoto.id}`}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88dvh] max-w-full flex-col overflow-hidden rounded-2xl border border-[#C59B27]/45 bg-[#1B1613] p-2 shadow-2xl sm:max-w-4xl"
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70dvh] w-full rounded-xl object-contain sm:max-h-[75dvh]"
              />
              <div className="flex items-center justify-between px-4 py-3 text-[#FAF5EB]">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D4AF37]">
                    {selectedPhoto.subtitle}
                  </p>
                  <p className="font-display text-xl font-medium">{selectedPhoto.title}</p>
                </div>
                <span className="text-xs font-light text-[#E7D9BE]/70">
                  {selectedIndex + 1} / {weddingData.gallery.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
