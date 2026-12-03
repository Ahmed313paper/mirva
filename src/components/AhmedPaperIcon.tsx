import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface AhmedPaperIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const AhmedPaperIcon: React.FC<AhmedPaperIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const ahmedConfig = ECOSYSTEM_CONFIG.apps[0];
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? ahmedConfig.iconSrc
      : srcStage === 'fallback'
        ? ahmedConfig.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        ahmedConfig.iconFallbackSrc &&
        ahmedConfig.iconFallbackSrc !== ahmedConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#E90305] border border-[#E60026]/35 shadow-[0_0_16px_rgba(230,0,38,0.18)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="Ahmed's Paper icon"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[80%] w-[80%]" fill="none" aria-hidden="true">
          <path
            d="M16 12H40L50 22V50H16V12Z"
            stroke="#FFFFFF"
            strokeWidth="3.5"
          />
          <path d="M40 12V22H50L40 12Z" fill="#FFFFFF" />
          <path
            d="M21 41C27 33 43 29 53 33M26 42L35 20L38 42"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="9" y="45" width="4" height="4" fill="#FFFFFF" />
          <rect x="14" y="47" width="5" height="5" fill="#FFFFFF" />
          <rect x="9" y="52" width="5" height="5" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
};
