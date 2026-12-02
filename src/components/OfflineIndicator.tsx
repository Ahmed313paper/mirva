import React from 'react';
import {WifiOff} from 'lucide-react';
import type {TranslationDictionary} from '../config/i18n';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  copy: TranslationDictionary;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({copy}) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 start-4 z-50 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-[#0B0F10] px-3.5 py-2 text-xs font-medium text-amber-300 shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{copy.controls.offlineBadge}</span>
    </div>
  );
};
