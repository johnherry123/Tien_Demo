import React, { useState } from 'react';
import { Heart, Menu, MessageSquare, Pause, Play, X } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface FloatingActionControlsProps {
  isPlaying: boolean;
  isAutoScrolling: boolean;
  onTogglePlay: () => void;
  onToggleAutoScroll: () => void;
  onOpenWishes: () => void;
  onHeartBurst: () => void;
}

export const FloatingActionControls: React.FC<FloatingActionControlsProps> = ({
  isPlaying,
  isAutoScrolling,
  onTogglePlay,
  onToggleAutoScroll,
  onOpenWishes,
  onHeartBurst,
}) => {
  const [dockVisible, setDockVisible] = useState(true);

  return (
    <>
      {/* Mobile / Narrow Tablet Top-Left Auto-Scroll Play Button (matches Cinelove 10,10 40x40) */}
      <button
        type="button"
        onClick={onToggleAutoScroll}
        aria-label={isAutoScrolling ? 'Tạm dừng tự động cuộn' : 'Tự động cuộn thiệp'}
        className="fixed left-2.5 top-2.5 z-[150] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#FF5470] to-[#DE1D44] text-white shadow-[0_4px_14px_rgba(225,22,60,0.38)] transition-transform active:scale-95 lg:hidden"
      >
        {isAutoScrolling ? (
          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
        )}
      </button>

      {/* Mobile / Narrow Tablet Top-Right Audio Disc Toggle (dark backdrop keeps white vinyl grooves crisp on white sections) */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Tạm dừng nhạc nền' : 'Bật nhạc nền'}
        className="fixed right-2.5 top-2.5 z-[150] flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full bg-[#141414] p-[2px] shadow-md transition-transform active:scale-95 lg:hidden"
      >
        <img
          src={weddingData.ornaments.audioDisc}
          alt=""
          aria-hidden="true"
          className={`h-full w-full rounded-full object-contain ${isPlaying ? 'disc-spinning' : ''}`}
        />
      </button>

      {/* Mobile Bottom-Right Dock Collapse Pill (Thumbnail + X / Menu) */}
      <div className="fixed bottom-14 right-2.5 z-[150] flex flex-col items-center lg:hidden">
        <button
          type="button"
          onClick={() => setDockVisible((v) => !v)}
          aria-label={dockVisible ? 'Ẩn thanh công cụ dưới' : 'Hiện thanh công cụ dưới'}
          className="flex cursor-pointer flex-col items-center rounded-full bg-gradient-to-b from-[#FF5B79] to-[#E92F54] p-[3px] shadow-[0_6px_18px_rgba(225,22,60,0.35)] transition-transform active:scale-95"
        >
          <img
            src={weddingData.hero.thumbImage}
            alt="Ảnh đôi"
            className="h-8 w-8 rounded-full border border-white/80 object-cover"
          />
          <span className="flex h-7 w-8 items-center justify-center text-white">
            {dockVisible ? (
              <X className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            )}
          </span>
        </button>
      </div>

      {/* Mobile Bottom Action Dock */}
      {dockVisible && (
        <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[145] flex items-center justify-center px-3 lg:hidden">
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenWishes}
              className="flex h-[39px] min-w-[156px] cursor-pointer items-center justify-between gap-2 rounded-[30px] bg-black/30 px-4 font-sans text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/40"
            >
              <span>Gửi lời chúc...</span>
              <MessageSquare className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onHeartBurst}
              className="flex h-[39px] cursor-pointer items-center gap-1.5 rounded-[30px] bg-black/30 px-4 font-sans text-xs font-medium text-white backdrop-blur-md transition-transform hover:bg-black/40 active:scale-95"
            >
              <Heart className="h-4 w-4 fill-[#FF5B79] text-[#FF5B79]" aria-hidden="true" />
              <span>Bắn tim</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
