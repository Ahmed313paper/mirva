import React from 'react';

interface MivraLeafMarkProps {
  className?: string;
}

/**
 * Transparent-background split pixel-leaf emblem matching the official Emerald MIRVA logo.
 * Left blade adapts to currentColor (white in dark mode, deep slate in light mode);
 * right pixel-dissolving blade & 4 floating pixels use Emerald Green (#10B981).
 */
export const MivraLeafMark: React.FC<MivraLeafMarkProps> = ({
  className = 'h-8 w-8',
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 text-[#0F172A] dark:text-[#F8FAFC] drop-shadow-[0_0_10px_rgba(16,185,129,0.22)] ${className}`}
    >
      {/* Left leaf blade & sweeping stem */}
      <path
        d="M101 15C73 20 44 34 31 58C25 69 24 80 28 89L17 104C14.5 107.5 15.5 112 19 113.5C22.5 115 27 113.5 29.5 109.5L39 95L101 15Z"
        fill="currentColor"
      />
      {/* Right emerald blade with notched pixel edge */}
      <path
        d="M103 18L43 94C58 98 76 92 87 79L80 72L87 65L79 57L88 48L95 55C102 42 104 29 103 18Z"
        fill="#10B981"
      />
      {/* 4 floating emerald pixel cubes */}
      <rect x="89" y="67" width="10" height="10" rx="1" fill="#10B981" />
      <rect x="96" y="53" width="7.5" height="7.5" rx="1" fill="#10B981" />
      <rect x="101" y="42" width="6.5" height="6.5" rx="1" fill="#10B981" />
      <rect x="105" y="61" width="6" height="6" rx="1" fill="#10B981" />
    </svg>
  );
};

interface MivraWordmarkProps {
  className?: string;
}

/**
 * Wide geometric futuristic MIRVA wordmark with signature Emerald Green horizontal bar inside 'A'.
 */
export const MivraWordmark: React.FC<MivraWordmarkProps> = ({
  className = 'h-4 w-auto',
}) => {
  return (
    <svg
      viewBox="0 0 330 52"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 text-[#0F172A] dark:text-[#F8FAFC] ${className}`}
    >
      {/* M */}
      <path
        d="M4 48V11C4 7.5 6.8 5 10.5 5C12.8 5 14.8 6.1 16.1 8L35 35.5L53.9 8C55.2 6.1 57.2 5 59.5 5C63.2 5 66 7.5 66 11V48H57V18.5L38.6 44.8C37.7 46.1 36.4 46.8 35 46.8C33.6 46.8 32.3 46.1 31.4 44.8L13 18.5V48H4Z"
        fill="currentColor"
      />
      {/* I */}
      <rect x="82" y="5" width="9.5" height="43" rx="1.5" fill="currentColor" />
      {/* R (open top-left futuristic bowl + left lower leg + kicked diagonal leg) */}
      <g transform="translate(-74, 0)">
        <path
          d="M180 5H222C232.5 5 239.5 11.2 239.5 19.8C239.5 27.6 233.6 33.4 224.8 34.4L241.5 48H228.5L212.5 34.6H189.5V48H180V26.5H221C226.4 26.5 230 23.8 230 19.8C230 15.8 226.4 13.2 221 13.2H180V5Z"
          fill="currentColor"
        />
      </g>
      {/* V */}
      <g transform="translate(73, 0)">
        <path
          d="M106 5H116.5L137.5 39.2L158.5 5H169L143.6 45.2C142.2 47.4 140 48.5 137.5 48.5C135 48.5 132.8 47.4 131.4 45.2L106 5Z"
          fill="currentColor"
        />
      </g>
      {/* A (outer chevron with open crossbar slot) */}
      <path
        d="M251 48L278.5 9C280.4 6.4 283.1 5 286.5 5C289.9 5 292.6 6.4 294.5 9L322 48H311.5L286.5 13.2L261.5 48H251Z"
        fill="currentColor"
      />
      {/* Signature Emerald Green horizontal crossbar inside A */}
      <path d="M273 33.5H300L304.2 40.5H268.8L273 33.5Z" fill="#10B981" />
    </svg>
  );
};

interface MivraStackedLockupProps {
  compact?: boolean;
}

/**
 * Full stacked Emerald Leaf + futuristic "MIRVA" + geometric Arabic "ميرفا" brand lockup
 * for the Slide-In Navigation Drawer and Footer.
 */
export const MivraStackedLockup: React.FC<MivraStackedLockupProps> = ({
  compact = false,
}) => {
  return (
    <div
      dir="ltr"
      className="inline-flex flex-col items-center text-center select-none"
    >
      <MivraLeafMark className={compact ? 'h-10 w-10' : 'h-12 w-12'} />
      <MivraWordmark
        className={compact ? 'mt-1.5 h-3.5 w-auto' : 'mt-2 h-4 w-auto'}
      />
      <span
        lang="ar"
        dir="rtl"
        className={`font-semibold leading-none tracking-normal text-[#0F172A] dark:text-[#F8FAFC] ${
          compact ? 'mt-1 text-sm' : 'mt-1.5 text-base'
        }`}
      >
        ميرفا
      </span>
    </div>
  );
};

export const MivraEmblem = MivraLeafMark;
