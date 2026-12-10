import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface NasagIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const NasagIcon: React.FC<NasagIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const nasagConfig = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'nasag');
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? nasagConfig?.iconSrc
      : srcStage === 'fallback'
        ? nasagConfig?.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        nasagConfig?.iconFallbackSrc &&
        nasagConfig.iconFallbackSrc !== nasagConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      dir="ltr"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#EA288C] border border-[#EA288C]/45 shadow-[0_0_16px_rgba(234,40,140,0.26)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="نسق - Nasag"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[88%] w-[88%]" fill="none" aria-hidden="true">
          <g transform="rotate(42 35 31)">
            {/* Top & bottom bold end-caps */}
            <rect x="19" y="10" width="32" height="4.5" fill="#FFFFFF" />
            <rect x="19" y="47.5" width="32" height="4.5" fill="#FFFFFF" />
            {/* Outer hourglass silhouette */}
            <path
              d="M23 14.5V23.5L32.5 31L23 38.5V47.5M47 14.5V23.5L37.5 31L47 38.5V47.5"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinejoin="miter"
            />
            {/* Inner glass wall */}
            <path
              d="M26.5 14.5V22L33.5 29.2M43.5 14.5V22L36.5 29.2M26.5 47.5V40L33.5 32.8M43.5 47.5V40L36.5 32.8"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
            {/* Upper chamber pixel sand */}
            <path d="M29 19H41L35 26L29 19Z" fill="#FFFFFF" />
            <rect x="31" y="16.5" width="2.5" height="2.5" fill="#FFFFFF" />
            <rect x="35.5" y="17" width="2.5" height="2.5" fill="#FFFFFF" />
            {/* Falling pixel grains */}
            <rect x="34" y="29" width="2" height="2" fill="#FFFFFF" />
            <rect x="34" y="33" width="2" height="2" fill="#FFFFFF" />
            {/* Lower chamber stepped sand pile */}
            <path d="M28 45.5H42V42H38.5V39.5H31.5V42H28V45.5Z" fill="#FFFFFF" />
          </g>
          {/* 5 detached white square pixels bottom-left */}
          <rect x="8.5" y="42" width="4.4" height="4.4" fill="#FFFFFF" />
          <rect x="16" y="44.5" width="3.8" height="3.8" fill="#FFFFFF" />
          <rect x="22" y="50" width="3.6" height="3.6" fill="#FFFFFF" />
          <rect x="15" y="51" width="2.8" height="2.8" fill="#FFFFFF" />
          <rect x="10" y="53.5" width="2.2" height="2.2" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
};
