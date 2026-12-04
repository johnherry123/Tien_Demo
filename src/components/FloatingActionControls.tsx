import React, { useEffect, useState } from 'react';
import { Disc3, Heart, MessageCircleHeart, Pause, Play, VolumeX, X } from 'lucide-react';
import { weddingAudio } from '../utils/audioEngine';

interface FloatingActionControlsProps {
  isAutoScrolling: boolean;
  onToggleAutoScroll: () => void;
  onOpenWishes: () => void;
  onBurstHearts: () => void;
  wishesCount: number;
}

export const FloatingActionControls: React.FC<FloatingActionControlsProps> = ({
  isAutoScrolling,
  onToggleAutoScroll,
  onOpenWishes,
  onBurstHearts,
  wishesCount,
}) => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(() => weddingAudio.getIsPlaying());
  const [isBarCollapsed, setIsBarCollapsed] = useState(false);

  useEffect(() => {
    return weddingAudio.subscribe(setIsPlayingMusic);
  }, []);

  return (
    <>
      {/* Top-Left (Mobile & Tablet): Cinema Auto-Scroll Toggle */}
      <button
        type="button"
        onClick={onToggleAutoScroll}
        aria-label={isAutoScrolling ? 'Tạm dừng cuộn tự động' : 'Bật cuộn tự động'}
        title={isAutoScrolling ? 'Tạm dừng cuộn tự động' : 'Tự động cuộn thiệp'}
        className="fixed left-3.5 top-3.5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#525530]/20 bg-white/90 text-[#7A2230] shadow-md backdrop-blur-md transition-transform hover:scale-105 lg:hidden"
      >
        {isAutoScrolling ? (
          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
        )}
      </button>

      {/* Top-Right (Mobile & Tablet): Music Vinyl Toggle */}
      <button
        type="button"
        onClick={() => weddingAudio.togglePlayback()}
        aria-label={isPlayingMusic ? 'Tạm dừng nhạc nền' : 'Phát nhạc nền'}
        className="fixed right-3.5 top-3.5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#525530]/25 bg-[#1C1B18] text-[#F5E7B8] shadow-md transition-transform hover:scale-105 lg:hidden"
      >
        {isPlayingMusic ? (
          <Disc3 className="disc-spinning h-5 w-5" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {/* Bottom Mobile Action Bar */}
      <div className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 lg:hidden pointer-events-none">
        {isBarCollapsed ? (
          <button
            type="button"
            onClick={() => setIsBarCollapsed(false)}
            aria-label="Mở thanh tác vụ thiệp cưới"
            className="pointer-events-auto flex h-11 items-center gap-2 rounded-full border border-[#525530]/25 bg-white/95 px-4 font-sans text-xs font-medium text-[#000624] shadow-lg backdrop-blur-md"
          >
            <Heart className="h-4 w-4 fill-[#7A2230] text-[#7A2230]" aria-hidden="true" />
            <span>Lời chúc ({wishesCount})</span>
          </button>
        ) : (
          <div className="pointer-events-auto flex w-full max-w-[380px] items-center gap-2 rounded-full border border-[#525530]/20 bg-white/92 p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.16)] backdrop-blur-md">
            <button
              type="button"
              onClick={onOpenWishes}
              className="flex min-h-[38px] flex-1 cursor-pointer items-center gap-2 rounded-full bg-[#F5F3EE] px-3.5 py-1.5 text-left font-sans text-xs text-[#4C4E42] transition-colors hover:bg-[#ECE9E0]"
            >
              <MessageCircleHeart className="h-4 w-4 shrink-0 text-[#525530]" aria-hidden="true" />
              <span className="truncate">Gửi lời chúc...</span>
            </button>

            <button
              type="button"
              onClick={onBurstHearts}
              className="flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#7A2230] px-3.5 py-1.5 font-sans text-xs font-medium text-white transition-transform active:scale-95"
            >
              <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Bắn tim</span>
            </button>

            <button
              type="button"
              onClick={() => setIsBarCollapsed(true)}
              aria-label="Thu gọn thanh dưới"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F5F3EE] text-[#525530] hover:bg-[#E7E4DA]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </>
  );
};
