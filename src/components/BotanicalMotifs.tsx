import React from 'react';

export const SongHyEmblem: React.FC<{ className?: string }> = ({ className = 'h-12 w-20' }) => (
  <svg viewBox="0 0 120 68" className={className} aria-hidden="true">
    <path
      d="M22 36 C12 24, 16 10, 30 14 C36 16, 40 22, 42 26 M98 36 C108 24, 104 10, 90 14 C84 16, 80 22, 78 26"
      fill="none"
      stroke="#E8CF88"
      strokeOpacity="0.65"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M16 42 C24 48, 34 50, 44 48 M104 42 C96 48, 86 50, 76 48"
      fill="none"
      stroke="#E8CF88"
      strokeOpacity="0.5"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <text
      x="60"
      y="45"
      textAnchor="middle"
      fill="#F5E8C3"
      fontSize="32"
      fontWeight="600"
      fontFamily="serif"
    >
      囍
    </text>
  </svg>
);
