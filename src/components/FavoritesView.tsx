import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Trash2 } from 'lucide-react';
import { buildOfficialPlatformLinks } from '../lib/musicEngine';
import { MUSIC_GENRES, type FavoriteEntry, type GenreFilter } from '../types/vibe';

interface FavoritesViewProps {
  favorites: FavoriteEntry[];
  onRemoveFavorite: (songId: string) => void;
  onGoToStudio: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favorites,
  onRemoveFavorite,
  onGoToStudio,
}) => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<GenreFilter>('Todos');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return favorites.filter((item) => {
      if (genre !== 'Todos' && item.song.genre !== genre) return false;
      if (!q) return true;
      return (
        item.song.title.toLowerCase().includes(q) ||
        item.song.artist.toLowerCase().includes(q) ||
        item.song.album.toLowerCase().includes(q)
      );
    });
  }, [favorites, query, genre]);

  return (
    <section aria-label="Canciones favoritas" className="mx-auto max-w-5xl space-y-6">
      <div className="space-y-2 border-b border-[#E4E1D9] pb-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[#111110]">
          Favoritos guardados
        </h1>
        <p className="text-sm text-[#5F5E59]">
          <span className="font-mono tabular-nums text-[#111110]">{favorites.length}</span>{' '}
          {favorites.length === 1 ? 'canción almacenada' : 'canciones almacenadas'} localmente en IndexedDB.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] px-6 py-16 text-center">
          <p className="font-display text-lg font-semibold text-[#111110]">
            Aún no tienes canciones guardadas
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#5F5E59]">
            Toca el ícono de corazón en cualquier recomendación del estudio para conservarla en tu dispositivo.
          </p>
          <button
            type="button"
            onClick={onGoToStudio}
            className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#111110] px-5 py-2.5 text-sm font-medium text-[#F7F6F3] transition-colors hover:bg-[#D63626]"
          >
            Ir al estudio
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Buscar en favoritos</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A7872]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar canción o artista..."
                className="min-h-[44px] w-full rounded-lg border border-[#E4E1D9] bg-[#FFFFFF] pr-3 pl-10 text-sm text-[#111110] placeholder:text-[#7A7872] focus:border-[#111110] focus:outline-none"
              />
            </label>

            <label className="flex items-center gap-2 text-xs text-[#5F5E59]">
              <span className="shrink-0">Género</span>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value as GenreFilter)}
                className="min-h-[44px] rounded-lg border border-[#E4E1D9] bg-[#FFFFFF] px-3 text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
              >
                <option value="Todos">Todos</option>
                {MUSIC_GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#5F5E59]">
              No hay favoritos que coincidan con ese filtro.
            </p>
          ) : (
            <div className="divide-y divide-[#E4E1D9] rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] px-5 sm:px-6">
              {filtered.map((entry) => {
                const links = buildOfficialPlatformLinks(entry.song.artist, entry.song.title);
                const savedDate = new Date(entry.savedAt).toLocaleDateString('es-MX', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                });
                return (
                  <article key={entry.songId} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 space-y-1">
                      <h2 className="font-display truncate text-lg font-semibold text-[#111110]">
                        {entry.song.title}
                      </h2>
                      <p className="text-sm text-[#5F5E59]">
                        <span className="font-medium text-[#111110]">{entry.song.artist}</span>
                        <span className="mx-1.5 text-[#C5C1B8]" aria-hidden="true">·</span>
                        <span>{entry.song.genre}</span>
                        <span className="mx-1.5 text-[#C5C1B8]" aria-hidden="true">·</span>
                        <span className="font-mono text-xs tabular-nums">{savedDate}</span>
                        {entry.sourceMode && (
                          <>
                            <span className="mx-1.5 text-[#C5C1B8]" aria-hidden="true">·</span>
                            <span className="text-xs">{entry.sourceMode}</span>
                          </>
                        )}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-medium">
                        <a
                          href={links.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#111110] underline decoration-[#D4D0C7] underline-offset-4 hover:text-[#D63626]"
                        >
                          Spotify <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={links.youtubeMusic}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#111110] underline decoration-[#D4D0C7] underline-offset-4 hover:text-[#D63626]"
                        >
                          YouTube Music <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={links.appleMusic}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#5F5E59] underline decoration-[#E4E1D9] underline-offset-4 hover:text-[#111110]"
                        >
                          Apple Music <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveFavorite(entry.songId)}
                      aria-label={`Eliminar ${entry.song.title} de favoritos`}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-[#E4E1D9] px-3.5 text-xs font-medium text-[#5F5E59] transition-colors hover:border-[#D63626] hover:text-[#D63626] sm:self-center"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Quitar
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
};
