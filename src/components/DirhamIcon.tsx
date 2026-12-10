import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface DirhamIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const DirhamIcon: React.FC<DirhamIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const dirhamConfig = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'dirham');
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? dirhamConfig?.iconSrc
      : srcStage === 'fallback'
        ? dirhamConfig?.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        dirhamConfig?.iconFallbackSrc &&
        dirhamConfig.iconFallbackSrc !== dirhamConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      dir="ltr"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#52270A] border border-[#85441A]/65 shadow-[0_0_16px_rgba(124,63,24,0.3)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="دِرهَم - Dirham"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[88%] w-[88%]" fill="none" aria-hidden="true">
          {/* Two banknotes rising from top-right pocket */}
          <path d="M31 19L37 11L47 21L41 27Z" fill="#FFFFFF" />
          <path d="M36 22L44 14L54 24L45 33Z" fill="#FFFFFF" />
          <circle cx="42" cy="24" r="3" fill="#52270A" />
          <circle cx="42" cy="24" r="2.1" fill="#FFFFFF" />
          {/* Tilted folded wallet body with notched bottom-left */}
          <path
            d="M25 18C26.5 16.5 29 16.5 30.5 18L47 34.5C48.5 36 48.5 38.5 47 40L36 51C34.5 52.5 32 52.5 30.5 51L27 47.5L29.5 45L27 42.5L24.5 45L21 41.5L23.5 39L21 36.5L18.5 39L14.5 35C13 33.5 13 31 14.5 29.5L25 18Z"
            fill="#FFFFFF"
          />
          {/* Double stitched flap lines */}
          <path
            d="M25 22L43 40M23 24.5L40.5 42"
            stroke="#52270A"
            strokeWidth="1.7"
          />
          {/* Rounded clasp strap + square cutout */}
          <rect
            x="35"
            y="38"
            width="11"
            height="7"
            rx="3.2"
            transform="rotate(42 35 38)"
            fill="#FFFFFF"
            stroke="#52270A"
            strokeWidth="1.8"
          />
          <rect
            x="36.5"
            y="40.2"
            width="2.6"
            height="2.6"
            transform="rotate(42 36.5 40.2)"
            fill="#52270A"
          />
          {/* Small square cutout near bottom-center */}
          <rect
            x="27.5"
            y="39.5"
            width="3"
            height="3"
            transform="rotate(45 27.5 39.5)"
            fill="#52270A"
          />
          {/* 5 detached white square pixels bottom-left */}
          <rect x="9" y="42" width="4.4" height="4.4" fill="#FFFFFF" />
          <rect x="16" y="44.5" width="3.8" height="3.8" fill="#FFFFFF" />
          <rect x="22" y="50" width="3.6" height="3.6" fill="#FFFFFF" />
          <rect x="15" y="51" width="2.8" height="2.8" fill="#FFFFFF" />
          <rect x="10" y="53.5" width="2.2" height="2.2" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
};
