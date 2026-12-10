import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface MuhawwilIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const MuhawwilIcon: React.FC<MuhawwilIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const muhawwilConfig = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'muhawwil');
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? muhawwilConfig?.iconSrc
      : srcStage === 'fallback'
        ? muhawwilConfig?.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        muhawwilConfig?.iconFallbackSrc &&
        muhawwilConfig.iconFallbackSrc !== muhawwilConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      dir="ltr"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#5B6472] border border-[#94A3B8]/40 shadow-[0_0_16px_rgba(91,100,114,0.28)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="مُحوّل - Muhawwil"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[88%] w-[88%]" fill="none" aria-hidden="true">
          {/* Upper-right outlined document frame with folded corner */}
          <path
            d="M28 19L38.5 8.5C39.3 7.7 40.7 7.7 41.5 8.5L53 20V30L43 40"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M53 20L46.5 26.5L53 30V20Z" fill="#FFFFFF" />
          {/* Opposing hooked shift arrows along 45deg diagonal seam */}
          <path
            d="M23 19.5H27.5L39.5 31.5V27L42 29.5V35.5L23 19.5Z"
            fill="#FFFFFF"
          />
          {/* Solid white lower-left transformed card with 3 bottom-left notches */}
          <path
            d="M24 23L41 40L31 50L27 46L29.5 43.5L27 41L24.5 43.5L21 40L23.5 37.5L21 35L18.5 37.5L15 34L24 23Z"
            fill="#FFFFFF"
          />
          {/* Inner #5B6472 parallel diagonal stripes */}
          <path
            d="M21 31L26 36M23.5 28.5L28.5 33.5M29.5 38.5L35 44M32 36L37.5 41.5"
            stroke="#5B6472"
            strokeWidth="1.8"
            strokeLinecap="square"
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
