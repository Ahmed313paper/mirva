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
      if (prev === 'primary' && ahmedConfig.iconFallbackSrc) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#050708] border border-[#E60026]/30 shadow-[0_0_16px_rgba(230,0,38,0.16)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="Ahmed's Paper icon"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full scale-[1.36] object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[82%] w-[82%]" fill="none" aria-hidden="true">
          <path
            d="M16 14C16 11.8 17.8 10 20 10H38L48 20V50C48 52.2 46.2 54 44 54H20C17.8 54 16 52.2 16 50V14Z"
            stroke="#F8FAFC"
            strokeWidth="3"
          />
          <path d="M38 10V18C38 19.1 38.9 20 40 20H48L38 10Z" fill="#E60026" />
          <path
            d="M17 41C27 34 39 27 44 33C46 36 42 40 34 42"
            stroke="#E60026"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M21 43L33 21L35 41M25 35H34"
            stroke="#F8FAFC"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="47" y="25" width="4" height="4" fill="#E60026" />
          <rect x="52" y="29" width="3.5" height="3.5" fill="#E60026" />
          <rect x="33" y="42" width="18" height="9" rx="3" fill="#E60026" />
        </svg>
      )}
    </span>
  );
};
