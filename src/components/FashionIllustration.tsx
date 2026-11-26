import React from 'react';
import { IllustrationKind } from '../types/taksize';

interface FashionIllustrationProps {
  kind: IllustrationKind;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  className?: string;
  blurred?: boolean;
}

export const FashionIllustration: React.FC<FashionIllustrationProps> = ({
  kind,
  primaryColor = '#FFFFFF',
  secondaryColor = '#151828',
  accentColor = '#F0142F',
  className = 'w-28 h-28',
  blurred = false,
}) => {
  const filterClass = blurred ? 'blur-md opacity-45 scale-95' : '';

  switch (kind) {
    case 'sneaker':
      return (
        <svg
          viewBox="0 0 140 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} ${filterClass} transition-transform duration-300`}
          aria-hidden="true"
        >
          {/* Sole */}
          <path
            d="M16 74C16 70 19 67 24 67H116C122 67 126 70 126 75C126 80 122 83 116 83H24C19 83 16 79 16 74Z"
            fill={secondaryColor}
          />
          {/* Upper shoe body */}
          <path
            d="M22 67V42C22 39 25 38 28 40C35 45 45 46 53 41L66 28C69 25 74 26 77 30L94 49C102 53 116 55 123 61C125 63 125 67 121 67H22Z"
            fill={primaryColor}
          />
          {/* Laces accent */}
          <path d="M68 35L74 41M74 40L80 46" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
          {/* Heel detail */}
          <path d="M22 50H32V67H22V50Z" fill={accentColor} fillOpacity="0.16" />
        </svg>
      );

    case 'coat':
    case 'trench':
      return (
        <svg
          viewBox="0 0 120 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} ${filterClass} transition-transform duration-300`}
          aria-hidden="true"
        >
          {/* Main coat silhouette */}
          <path
            d="M36 18L20 34L12 88L27 91L33 54V112H87V54L93 91L108 88L100 34L84 18H70L60 32L50 18H36Z"
            fill={primaryColor}
          />
          {/* Center placket line */}
          <rect x="58" y="34" width="4" height="78" fill={secondaryColor} fillOpacity="0.35" />
          {/* Collar lapels */}
          <path d="M50 18L60 36L44 40L39 24L50 18Z" fill={secondaryColor} fillOpacity="0.2" />
          <path d="M70 18L60 36L76 40L81 24L70 18Z" fill={secondaryColor} fillOpacity="0.2" />
          {/* Buttons */}
          <circle cx="60" cy="52" r="3" fill={accentColor} />
          <circle cx="60" cy="70" r="3" fill={accentColor} />
          <circle cx="60" cy="88" r="3" fill={accentColor} />
        </svg>
      );

    case 'shirt':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} ${filterClass} transition-transform duration-300`}
          aria-hidden="true"
        >
          <path
            d="M38 22L16 37L24 57L36 51V102H84V51L96 57L104 37L82 22L70 28C64 31 56 31 50 28L38 22Z"
            fill={primaryColor}
          />
          <path
            d="M47 23C51 31 69 31 73 23"
            stroke={secondaryColor}
            strokeOpacity="0.25"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="64" y="54" width="12" height="13" rx="2" fill={secondaryColor} fillOpacity="0.14" />
        </svg>
      );

    case 'bag':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} ${filterClass} transition-transform duration-300`}
          aria-hidden="true"
        >
          {/* Handle */}
          <path
            d="M44 44V34C44 25.1634 51.1634 18 60 18C68.8366 18 76 25.1634 76 34V44"
            stroke={primaryColor}
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Bag body */}
          <path
            d="M27 44H93L100 97C100.5 101 97.5 104 93.5 104H26.5C22.5 104 19.5 101 20 97L27 44Z"
            fill={primaryColor}
          />
          {/* Flap / Lock detail */}
          <rect x="54" y="61" width="12" height="10" rx="2.5" fill={secondaryColor} />
          <path d="M27 44H93L91 56H29L27 44Z" fill={secondaryColor} fillOpacity="0.12" />
        </svg>
      );

    case 'boot':
    case 'loafers':
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${className} ${filterClass} transition-transform duration-300`}
          aria-hidden="true"
        >
          {/* Boot shaft & foot */}
          <path
            d="M38 20H65V65C65 71 71 75 82 77C91 78.5 96 83 96 90H36V20Z"
            fill={primaryColor}
          />
          {/* Sole */}
          <path
            d="M35 90H97V97C97 99.5 95 101 92 101H67L62 97H51L48 101H38C36 101 35 99.5 35 97V90Z"
            fill={secondaryColor}
          />
          {/* Elastic gore panel */}
          <rect x="46" y="34" width="10" height="24" rx="4" fill={secondaryColor} fillOpacity="0.22" />
        </svg>
      );
  }
};
