import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface QalamiIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const QalamiIcon: React.FC<QalamiIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const qalamiConfig = ECOSYSTEM_CONFIG.apps[1];
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? qalamiConfig.iconSrc
      : srcStage === 'fallback'
        ? qalamiConfig.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        qalamiConfig.iconFallbackSrc &&
        qalamiConfig.iconFallbackSrc !== qalamiConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#0136FD] border border-[#2563EB]/35 shadow-[0_0_16px_rgba(37,99,235,0.20)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="Qalami icon"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[78%] w-[78%]" fill="none" aria-hidden="true">
          <path
            d="M46.5 13.5L50.5 17.5C51.9 18.9 51.9 21.1 50.5 22.5L26 47L17 49L19 40L41.5 13.5C42.9 12.1 45.1 12.1 46.5 13.5Z"
            fill="#FFFFFF"
          />
          <rect x="13" y="45" width="4" height="4" fill="#FFFFFF" />
          <rect x="19" y="49" width="3.5" height="3.5" fill="#FFFFFF" />
          <rect x="15" y="53" width="3" height="3" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
};
