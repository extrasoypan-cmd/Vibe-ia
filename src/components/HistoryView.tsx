import React, { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import type { HistoryEntry } from '../types/vibe';

interface HistoryViewProps {
  history: HistoryEntry[];
  onLoadEntry: (entry: HistoryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
  onGoToStudio: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onLoadEntry,
  onDeleteEntry,
  onClearAll,
  onGoToStudio,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <section aria-label="Historial de análisis" className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 border-b border-[#E4E1D9] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#111110]">
            Historial local
          </h1>
          <p className="text-sm text-[#5F5E59]">
            Últimos <span className="font-mono tabular-nums text-[#111110]">{history.length}</span>{' '}
            análisis guardados con miniaturas comprimidas (máximo 30 para cuidar la memoria del teléfono).
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex shrink-0 items-center gap-2">
            {confirmClear ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-[#D63626] px-4 text-xs font-medium text-white hover:bg-[#B82B1D]"
                >
                  Confirmar borrado
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-[#E4E1D9] px-3.5 text-xs font-medium text-[#5F5E59] hover:text-[#111110]"
                >
                  Cancelar
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E4E1D9] bg-[#FFFFFF] px-4 text-xs font-medium text-[#5F5E59] transition-colors hover:border-[#D63626] hover:text-[#D63626]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Borrar historial
              </button>
            )}
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[#111110]">
            Sin análisis registrados todavía
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#5F5E59]">
            Cada vez que subas una fotografía o selecciones una referencia, guardaremos su huella cromática aquí.
          </p>
          <button
            type="button"
            onClick={onGoToStudio}
            className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#111110] px-5 py-2.5 text-sm font-medium text-[#F7F6F3] transition-colors hover:bg-[#D63626]"
          >
            Analizar una fotografía
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {history.map((entry) => {
            const dateStr = new Date(entry.createdAt).toLocaleString('es-MX', {
              day: 'numeric',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            });
            return (
              <article
                key={entry.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE9E2]">
                  {entry.thumbnailDataUrl ? (
                    <img
                      src={entry.thumbnailDataUrl}
                      alt={`Miniatura de ${entry.filename}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-[#7A7872]">
                      Sin miniatura
                    </div>
                  )}
                </div>

                {/* Compact color strip */}
                <div className="flex h-2 w-full" aria-hidden="true">
                  {entry.profile.palette.map((s) => (
                    <div key={s.hex} style={{ width: `${Math.max(8, s.ratio * 100)}%`, backgroundColor: s.hex }} />
                  ))}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#7A7872]">
                      <span className="truncate font-mono tabular-nums">{dateStr}</span>
                      <span className="shrink-0 font-medium text-[#111110]">{entry.mode}</span>
                    </div>
                    <h2 className="font-display truncate text-base font-semibold text-[#111110]">
                      {entry.filename}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#5F5E59]">
                      Sugerencia principal:{' '}
                      <span className="font-medium text-[#111110]">{entry.topTrack.title}</span> —{' '}
                      {entry.topTrack.artist} ({entry.topTrack.affinity}%)
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#E4E1D9] pt-3">
                    <button
                      type="button"
                      onClick={() => onLoadEntry(entry)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#111110] transition-colors hover:text-[#D63626]"
                    >
                      Cargar análisis
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label={`Eliminar análisis de ${entry.filename}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-[#7A7872] transition-colors hover:bg-[#FDF3F2] hover:text-[#D63626]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
