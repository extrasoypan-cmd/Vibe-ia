import React, { useState } from 'react';
import { Clock, Download, Heart, ShieldCheck, Sparkles, Upload, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export type AppTab = 'studio' | 'favorites' | 'history' | 'audit';

interface HeaderNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  favoritesCount: number;
  historyCount: number;
  onQuickUpload: () => void;
}

const NAV_ITEMS: Array<{ id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'studio', label: 'Estudio', icon: Sparkles },
  { id: 'favorites', label: 'Favoritos', icon: Heart },
  { id: 'history', label: 'Historial', icon: Clock },
  { id: 'audit', label: 'Auditoría', icon: ShieldCheck },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  onSelectTab,
  favoritesCount,
  historyCount,
  onQuickUpload,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const showInstallCTA = !isInstalled && (isInstallable || isIOS);

  return (
    <>
      {/* 3-Zone Top Bar Contract (compact 52px on mobile to stay well under 15% sticky cap) */}
      <header className="sticky top-0 z-30 border-b border-[#E4E1D9] bg-[#F7F6F3]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[52px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16 lg:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('studio')}
            className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-[#111110] transition-colors hover:text-[#D63626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D63626]"
          >
            VIBE AI
          </button>

          {/* Zone 2: Desktop single-line text nav links */}
          <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const count =
                item.id === 'favorites' ? favoritesCount : item.id === 'history' ? historyCount : 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D63626] ${
                    isActive ? 'text-[#111110]' : 'text-[#5F5E59] hover:text-[#111110]'
                  }`}
                >
                  {item.label}
                  {count > 0 && (
                    <span className="ml-1.5 font-mono text-[11px] tabular-nums text-[#7A7872]">
                      {count}
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#D63626]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex shrink-0 items-center">
            {showInstallCTA ? (
              <button
                type="button"
                onClick={() => {
                  if (isInstallable) {
                    void install();
                  } else if (isIOS) {
                    setShowIOSGuide(true);
                  }
                }}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#111110] px-4 py-2 text-xs font-medium text-[#F7F6F3] transition-colors hover:bg-[#D63626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63626]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Instalar app
              </button>
            ) : (
              <button
                type="button"
                onClick={onQuickUpload}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#111110] px-4 py-2 text-xs font-medium text-[#F7F6F3] transition-colors hover:bg-[#D63626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63626]"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Subir foto
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar (Android thumb-zone, h-16) */}
      <nav
        aria-label="Navegación móvil"
        className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t border-[#E4E1D9] bg-[#FFFFFF]/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-16 grid-cols-4 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D63626] ${
                  isActive ? 'text-[#D63626]' : 'text-[#5F5E59]'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="whitespace-nowrap text-[11px] font-medium tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* iOS Safari Installation Guide Modal */}
      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="ios-install-title" className="font-display text-lg font-semibold text-[#111110]">
                Instalar en iPhone o iPad
              </h2>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Cerrar guía de instalación"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#5F5E59] hover:bg-[#F0EEE9] hover:text-[#111110]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5F5E59]">
              <li>1. Toca el botón <strong className="font-semibold text-[#111110]">Compartir</strong> en la barra de Safari.</li>
              <li>2. Desliza y elige <strong className="font-semibold text-[#111110]">Agregar a pantalla de inicio</strong>.</li>
              <li>3. Confirma con <strong className="font-semibold text-[#111110]">Agregar</strong> para abrir VIBE AI como app.</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-6 min-h-[44px] w-full rounded-lg bg-[#111110] px-4 py-2 text-sm font-medium text-[#F7F6F3] transition-colors hover:bg-[#D63626]"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};
