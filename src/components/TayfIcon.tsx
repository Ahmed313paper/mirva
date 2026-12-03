import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface TayfIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const TayfIcon: React.FC<TayfIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const tayfConfig = ECOSYSTEM_CONFIG.apps[2];
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? tayfConfig.iconSrc
      : srcStage === 'fallback'
        ? tayfConfig.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        tayfConfig.iconFallbackSrc &&
        tayfConfig.iconFallbackSrc !== tayfConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#FFB800] border border-[#FFB800]/45 shadow-[0_0_16px_rgba(255,184,0,0.22)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="Tayf icon"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full scale-[1.06] object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[80%] w-[80%]" fill="none" aria-hidden="true">
          <path
            d="M32 10L54 32L32 54L10 32L32 10Z"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M27 37L31 23L41 33L27 37Z"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="33.5" cy="30.5" r="2" fill="#FFFFFF" />
          <rect x="20" y="45" width="3.5" height="3.5" fill="#FFFFFF" />
          <rect x="24" y="49" width="3.5" height="3.5" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
};
