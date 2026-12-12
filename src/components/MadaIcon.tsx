import React, {useState} from 'react';
import {ECOSYSTEM_CONFIG} from '../config/ecosystem';

interface MadaIconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-6 w-6 rounded-md',
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-10 w-10 rounded-xl',
  lg: 'h-14 w-14 rounded-2xl',
};

export const MadaIcon: React.FC<MadaIconProps> = ({
  size = 'md',
  className = '',
}) => {
  const madaConfig = ECOSYSTEM_CONFIG.apps.find((a) => a.id === 'mada');
  const [srcStage, setSrcStage] = useState<'primary' | 'fallback' | 'svg'>('primary');

  const activeSrc =
    srcStage === 'primary'
      ? madaConfig?.iconSrc
      : srcStage === 'fallback'
        ? madaConfig?.iconFallbackSrc
        : null;

  const handleImgError = () => {
    setSrcStage((prev) => {
      if (
        prev === 'primary' &&
        madaConfig?.iconFallbackSrc &&
        madaConfig.iconFallbackSrc !== madaConfig.iconSrc
      ) {
        return 'fallback';
      }
      return 'svg';
    });
  };

  return (
    <span
      dir="ltr"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[#048A55] border border-[#048A55]/55 shadow-[0_0_16px_rgba(4,138,85,0.28)] ${SIZE_MAP[size]} ${className}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt="مدى - Mada"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          className="h-full w-full object-cover select-none pointer-events-none"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-[88%] w-[88%]" fill="none" aria-hidden="true">
          {/* White right-pointing play triangle */}
          <path d="M18 18L42 32L18 46V18Z" fill="#FFFFFF" />
          {/* Three trailing pixel squares: white, mint green #6EE7B7, white */}
          <rect x="44" y="29" width="5" height="5" fill="#FFFFFF" />
          <rect x="51" y="29.6" width="3.8" height="3.8" fill="#6EE7B7" />
          <rect x="56.8" y="30.4" width="2.6" height="2.6" fill="#FFFFFF" />
        </svg>
      )}
    </span>
  );
};
