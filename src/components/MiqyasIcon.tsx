import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface MiqyasIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const MiqyasIcon: React.FC<MiqyasIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const miqyasConfig = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'miqyas');
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? miqyasConfig?.iconSrc
      : srcStage === 'fallback'
        ? miqyasConfig?.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        miqyasConfig?.iconFallbackSrc &&
        miqyasConfig.iconFallbackSrc !== miqyasConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#7C3AED] border border-[#8B5CF6]/45 shadow-[0_0_16px_rgba(124,58,237,0.28)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="مِقياس - Miqyas"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[88%] w-[88%]" fill="none" aria-hidden="true">
          {/* 45-degree drafting set-square pointing top-right */}
          <path d="M53 10L11 33L33 55L53 10Z" fill="#FFFFFF" />
          {/* Inner triangular cutout */}
          <path d="M40 24L22 34L32 44L40 24Z" fill="#7C3AED" />
          {/* Negative-space ruler ticks along top-left edge */}
          <path
            d="M17 30L19 33M21 27.8L22.6 30.2M25 25.6L27 28.6M29 23.4L30.6 25.8M33 21.2L35 24.2M37 19L38.6 21.4M41 16.8L43 19.8M45 14.6L46.6 17"
            stroke="#7C3AED"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          {/* Negative-space ruler ticks along right edge */}
          <path
            d="M49 19L45.8 17.6M47.2 23L44.6 21.9M45.4 27L42.2 25.6M43.6 31L41 29.9M41.8 35L38.6 33.6M40 39L37.4 37.9M38.2 43L35 41.6M36.4 47L33.8 45.9"
            stroke="#7C3AED"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          {/* Bottom-left dissolving pixel notches & floating squares */}
          <rect x="20" y="42" width="3.5" height="3.5" transform="rotate(45 20 42)" fill="#7C3AED" />
          <rect x="25" y="47" width="3.5" height="3.5" transform="rotate(45 25 47)" fill="#7C3AED" />
          <rect x="10" y="41" width="4" height="4" fill="#FFFFFF" />
          <rect x="16.5" y="43.5" width="3.5" height="3.5" fill="#FFFFFF" />
          <rect x="15.5" y="50" width="2.8" height="2.8" fill="#FFFFFF" />
          <rect x="22" y="49" width="3.5" height="3.5" fill="#FFFFFF" />
          <rect x="11" y="52.5" width="2.2" height="2.2" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
};
