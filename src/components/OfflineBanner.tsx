import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-[#E4E1D9] bg-[#111110] px-4 py-2 text-center text-xs text-[#F7F6F3]"
    >
      <span className="inline-flex items-center gap-2">
        <WifiOff className="h-3.5 w-3.5 text-[#D63626]" aria-hidden="true" />
        Modo sin conexión: el análisis visual y el motor musical siguen funcionando en tu dispositivo.
      </span>
    </div>
  );
};
