import React, { useState } from 'react';

interface TakSizeLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  darkText?: boolean;
  onClick?: () => void;
}

export const TakSizeLogo: React.FC<TakSizeLogoProps> = ({
  size = 'md',
  showWordmark = true,
  darkText = false,
  onClick,
}) => {
  const [imgError, setImgError] = useState(false);

  const iconSizes = {
    sm: 'w-7 h-7 rounded-lg',
    md: 'w-9 h-9 rounded-xl',
    lg: 'w-14 h-14 rounded-2xl',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${
        onClick ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0142F] rounded-xl' : ''
      }`}
    >
      {!imgError ? (
        <img
          src="/assets/aistudio/photo_1731558991_d_7516ab68.jfif"
          alt="لوگوی تک‌سایز"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${iconSizes[size]} object-cover shadow-sm shrink-0`}
        />
      ) : (
        <div
          className={`${iconSizes[size]} bg-[#F0142F] text-white font-extrabold flex items-center justify-center shadow-sm shrink-0 text-sm`}
          aria-hidden="true"
        >
          TS
        </div>
      )}

      {showWordmark && (
        <span className={`${textSizes[size]} font-extrabold tracking-tight leading-none whitespace-nowrap`}>
          <span className={darkText ? 'text-[#141625]' : 'text-white'}>تک</span>
          <span className="text-[#F0142F]">‌سایز</span>
        </span>
      )}
    </Wrapper>
  );
};
