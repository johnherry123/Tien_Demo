import React, { useEffect, useState } from 'react';
import { Disc3, Volume2, VolumeX } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { weddingAudio } from '../utils/audioEngine';

export const MusicVinylDisc: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(() => weddingAudio.getIsPlaying());

  useEffect(() => {
    return weddingAudio.subscribe(setIsPlaying);
  }, []);

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 sm:bottom-8 sm:right-8">
      <button
        type="button"
        onClick={() => weddingAudio.togglePlayback()}
        aria-label={isPlaying ? 'Tạm dừng nhạc nền đám cưới' : 'Phát nhạc nền đám cưới'}
        aria-pressed={isPlaying}
        className="group relative flex min-h-[48px] min-w-[48px] cursor-pointer items-center gap-3 rounded-full border border-[#C59B27]/55 bg-[#FCF9F2]/95 p-1.5 shadow-[0_10px_30px_rgba(34,30,27,0.14)] backdrop-blur-md transition-all duration-300 hover:border-[#C59B27] hover:shadow-[0_12px_36px_rgba(197,155,39,0.22)] sm:pr-4"
      >
        <span
          className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B27]/70 bg-gradient-to-br from-[#2E261E] via-[#1B1612] to-[#3A2E20] shadow-inner ${
            isPlaying ? 'vinyl-spinning' : ''
          }`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full border border-[#D4AF37]/30"
          />
          <Disc3 className="h-5 w-5 text-[#E6C45A]" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute h-2 w-2 rounded-full bg-[#FFF6D6] ring-1 ring-[#8A6623]"
          />
        </span>

        <span className="hidden flex-col items-start text-left sm:flex">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6623]">
            {isPlaying ? (
              <>
                <Volume2 className="h-3 w-3" aria-hidden="true" />
                Đang phát
              </>
            ) : (
              <>
                <VolumeX className="h-3 w-3" aria-hidden="true" />
                Nhạc nền
              </>
            )}
          </span>
          <span className="text-[11px] font-medium text-[#221E1B]">
            {weddingData.audio.title}
          </span>
        </span>
      </button>
    </div>
  );
};
