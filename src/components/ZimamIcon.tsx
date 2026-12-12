import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface ZimamIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const ZimamIcon: React.FC<ZimamIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const zimamConfig = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'zimam');
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? zimamConfig?.iconSrc
      : srcStage === 'fallback'
        ? zimamConfig?.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        zimamConfig?.iconFallbackSrc &&
        zimamConfig.iconFallbackSrc !== zimamConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      dir="ltr"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#EB530A] border border-[#EB530A]/55 shadow-[0_0_16px_rgba(235,83,10,0.28)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="زمام - Zimam"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[88%] w-[88%]" fill="none" aria-hidden="true">
          <g transform="rotate(42 35 30)">
            {/* Crown on top of clipboard */}
            <path d="M23 11L26 3L31 8L35 2L39 8L44 3L47 11H23Z" fill="#FFFFFF" />
            {/* Clipboard clip bar */}
            <rect x="24" y="12.5" width="22" height="3.5" rx="1.2" fill="#FFFFFF" />
            {/* Outer ticket frame with bottom-left pixel notches */}
            <path
              d="M19 15H51V49H39V46H35V49H29V46H25V49H19V15Z"
              stroke="#FFFFFF"
              strokeWidth="2.8"
              fill="#FFFFFF"
            />
            {/* Inner orange checkmarks and task lines */}
            <rect x="23.5" y="21" width="5" height="5" stroke="#EB530A" strokeWidth="1.6" fill="none" />
            <path d="M24.5 23.5L26 25L29 21.8" stroke="#EB530A" strokeWidth="1.8" strokeLinecap="square" />
            <line x1="31.5" y1="22.5" x2="46" y2="22.5" stroke="#EB530A" strokeWidth="2.1" />
            <line x1="31.5" y1="25.5" x2="42" y2="25.5" stroke="#EB530A" strokeWidth="1.8" />

            <rect x="23.5" y="30" width="5" height="5" stroke="#EB530A" strokeWidth="1.6" fill="none" />
            <path d="M24.5 32.5L26 34L29 30.8" stroke="#EB530A" strokeWidth="1.8" strokeLinecap="square" />
            <line x1="31.5" y1="31.5" x2="46" y2="31.5" stroke="#EB530A" strokeWidth="2.1" />
            <line x1="31.5" y1="34.5" x2="43.5" y2="34.5" stroke="#EB530A" strokeWidth="1.8" />

            <path d="M24.5 40.5L26.2 42.2L29.5 38.8" stroke="#EB530A" strokeWidth="2" strokeLinecap="square" />
            <line x1="31.5" y1="40.5" x2="44.5" y2="40.5" stroke="#EB530A" strokeWidth="2.1" />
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
