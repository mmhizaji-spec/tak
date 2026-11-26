import React from 'react';

interface ChessQueenCrownIconProps {
  className?: string;
  filled?: boolean;
}

// Chess Queen Crown icon (تاج وزیر شطرنج)
export const ChessQueenCrownIcon: React.FC<ChessQueenCrownIconProps> = ({
  className = 'w-5 h-5',
  filled = false,
}) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 1.5 : 1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* 5 Queen crown orbs */}
      <circle cx="12" cy="4" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="6.5" cy="6" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="6" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="3" cy="9.5" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="21" cy="9.5" r="1.1" fill="currentColor" stroke="none" />
      {/* Crown spikes */}
      <path d="M3.5 10.8L6.3 17.5H17.7L20.5 10.8L16.2 13.8L17.2 7.4L13.5 12.6L12 5.6L10.5 12.6L6.8 7.4L7.8 13.8L3.5 10.8Z" />
      {/* Queen base band */}
      <path d="M5.5 20H18.5" strokeWidth="2" />
    </svg>
  );
};
