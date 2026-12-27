import React from 'react';
import { ArrowUpRight, Heart } from 'lucide-react';
import type { SongRecommendation } from '../types/vibe';

interface SongRowProps {
  recommendation: SongRecommendation;
  isFavorite: boolean;
  onToggleFavorite: (rec: SongRecommendation) => void;
}

export const SongRow: React.FC<SongRowProps> = ({
  recommendation,
  isFavorite,
  onToggleFavorite,
}) => {
  const { song, rank, affinity, rationale, links } = recommendation;

  return (
    <article className="animate-vibe-in border-b border-[#E4E1D9] py-5 first:pt-2 last:border-b-0">
      <div className="flex items-start gap-4">
        {/* Editorial index number */}
        <span className="w-7 shrink-0 pt-0.5 font-mono text-sm tabular-nums text-[#7A7872]">
          {String(rank).padStart(2, '0')}
        </span>

        {/* Main track info */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display truncate text-lg font-semibold leading-snug text-[#111110]">
                {song.title}
              </h3>
              <p className="mt-0.5 text-sm text-[#5F5E59]">
                <span className="font-medium text-[#111110]">{song.artist}</span>
                <span className="mx-1.5 text-[#C5C1B8]" aria-hidden="true">·</span>
                <span>{song.album}</span>
                <span className="mx-1.5 text-[#C5C1B8]" aria-hidden="true">·</span>
                <span className="font-mono text-xs tabular-nums">{song.year}</span>
                <span className="mx-1.5 text-[#C5C1B8]" aria-hidden="true">·</span>
                <span>{song.genre}</span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <div className="text-right">
                <p className="font-mono text-sm font-medium tabular-nums text-[#111110]">
                  {affinity}%
                </p>
                <p className="font-mono text-[11px] tabular-nums text-[#7A7872]">
                  {song.bpm} BPM
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleFavorite(recommendation)}
                aria-label={
                  isFavorite
                    ? `Quitar ${song.title} de favoritos`
                    : `Guardar ${song.title} en favoritos`
                }
                aria-pressed={isFavorite}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63626] ${
                  isFavorite
                    ? 'border-[#D63626] bg-[#FDF3F2] text-[#D63626]'
                    : 'border-[#E4E1D9] bg-[#FFFFFF] text-[#5F5E59] hover:border-[#111110] hover:text-[#111110]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="max-w-[65ch] text-sm leading-relaxed text-[#5F5E59]">{rationale}</p>

          {/* Official platform search links */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-medium">
            <a
              href={links.spotify}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buscar ${song.title} de ${song.artist} en Spotify`}
              className="inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap text-[#111110] underline decoration-[#D4D0C7] underline-offset-4 transition-colors hover:text-[#D63626] hover:decoration-[#D63626]"
            >
              Spotify
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={links.youtubeMusic}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buscar ${song.title} de ${song.artist} en YouTube Music`}
              className="inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap text-[#111110] underline decoration-[#D4D0C7] underline-offset-4 transition-colors hover:text-[#D63626] hover:decoration-[#D63626]"
            >
              YouTube Music
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={links.appleMusic}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buscar ${song.title} de ${song.artist} en Apple Music`}
              className="inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap text-[#111110] underline decoration-[#D4D0C7] underline-offset-4 transition-colors hover:text-[#D63626] hover:decoration-[#D63626]"
            >
              Apple Music
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buscar ${song.title} de ${song.artist} en YouTube`}
              className="inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap text-[#5F5E59] underline decoration-[#E4E1D9] underline-offset-4 transition-colors hover:text-[#111110] hover:decoration-[#111110]"
            >
              YouTube
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
