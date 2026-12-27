/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuditView } from './components/AuditView';
import { FavoritesView } from './components/FavoritesView';
import { HeaderNav, type AppTab } from './components/HeaderNav';
import { HistoryView } from './components/HistoryView';
import { OfflineBanner } from './components/OfflineBanner';
import { PhotoStage } from './components/PhotoStage';
import { SongRow } from './components/SongRow';
import { SAMPLE_PHOTOS } from './data/samplePhotos';
import {
  clearAllHistory,
  deleteHistoryEntry,
  getAllFavorites,
  getAllHistory,
  removeFavorite,
  saveFavorite,
  saveHistoryEntry,
} from './lib/db';
import { recommendSongs } from './lib/musicEngine';
import { analyzeImageFile, analyzeImageUrl } from './lib/visualAnalyzer';
import {
  MUSIC_GENRES,
  type FavoriteEntry,
  type GenreFilter,
  type HistoryEntry,
  type RecommendationMode,
  type SamplePhoto,
  type SongRecommendation,
  type VisualProfile,
} from './types/vibe';

const GENRE_OPTIONS: GenreFilter[] = ['Todos', ...MUSIC_GENRES];

export default function App() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [activeTab, setActiveTab] = useState<AppTab>('studio');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [profile, setProfile] = useState<VisualProfile | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [mode, setMode] = useState<RecommendationMode>('MATCH');
  const [genreFilter, setGenreFilter] = useState<GenreFilter>('Todos');

  const [favorites, setFavorites] = useState<FavoriteEntry[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const favoriteIds = useMemo(() => new Set(favorites.map((f) => f.songId)), [favorites]);

  const recommendations = useMemo(() => {
    if (!profile) return [];
    return recommendSongs(profile, {
      mode,
      genre: genreFilter,
      limit: genreFilter === 'Todos' ? 12 : 10,
    });
  }, [profile, mode, genreFilter]);

  const releaseObjectUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  // Hydrate persisted favorites & history from IndexedDB on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const [favs, hist] = await Promise.all([getAllFavorites(), getAllHistory()]);
      if (active) {
        setFavorites(favs);
        setHistory(hist);
      }
    })();

    return () => {
      active = false;
      releaseObjectUrl();
    };
  }, [releaseObjectUrl]);

  // Analyze the first reference photo automatically so the studio opens alive with real pixel data
  useEffect(() => {
    let cancelled = false;
    const initialSample = SAMPLE_PHOTOS[0];
    setIsAnalyzing(true);
    analyzeImageUrl(initialSample.url, initialSample.label)
      .then(({ profile: analyzed, previewUrl: url }) => {
        if (!cancelled) {
          setPreviewUrl(url);
          setProfile(analyzed);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Sube una fotografía desde tu dispositivo para iniciar el análisis.');
        }
      })
      .finally(() => {
        if (!cancelled) setIsAnalyzing(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const recordHistory = useCallback(
    async (
      analyzed: VisualProfile,
      thumbnailDataUrl: string,
      selectedMode: RecommendationMode,
      selectedGenre: GenreFilter
    ) => {
      const topList = recommendSongs(analyzed, { mode: selectedMode, genre: selectedGenre, limit: 1 });
      const top = topList[0];
      if (!top) return;

      const entry: HistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: Date.now(),
        filename: analyzed.filename,
        thumbnailDataUrl,
        profile: analyzed,
        mode: selectedMode,
        genreFilter: selectedGenre,
        topTrack: {
          id: top.song.id,
          title: top.song.title,
          artist: top.song.artist,
          genre: top.song.genre,
          affinity: top.affinity,
        },
      };

      await saveHistoryEntry(entry);
      setHistory(await getAllHistory());
    },
    []
  );

  const handleAnalyzeFile = useCallback(
    async (file: File) => {
      setError(null);
      setIsAnalyzing(true);
      setActiveTab('studio');
      try {
        const result = await analyzeImageFile(file);
        releaseObjectUrl();
        objectUrlRef.current = result.previewUrl;
        setPreviewUrl(result.previewUrl);
        setProfile(result.profile);
        await recordHistory(result.profile, result.thumbnailDataUrl, mode, genreFilter);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo procesar esta imagen.';
        setError(msg);
      } finally {
        setIsAnalyzing(false);
      }
    },
    [genreFilter, mode, recordHistory, releaseObjectUrl]
  );

  const handleSelectSample = useCallback(
    async (sample: SamplePhoto) => {
      setError(null);
      setIsAnalyzing(true);
      setActiveTab('studio');
      try {
        const result = await analyzeImageUrl(sample.url, sample.label);
        releaseObjectUrl();
        setPreviewUrl(result.previewUrl);
        setProfile(result.profile);
        await recordHistory(result.profile, result.thumbnailDataUrl, mode, genreFilter);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo analizar la fotografía de referencia.';
        setError(msg);
      } finally {
        setIsAnalyzing(false);
      }
    },
    [genreFilter, mode, recordHistory, releaseObjectUrl]
  );

  const handleTriggerUpload = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleAnalyzeFile(file);
    }
    e.target.value = '';
  };

  const handleToggleFavorite = useCallback(
    async (rec: SongRecommendation) => {
      if (favoriteIds.has(rec.song.id)) {
        await removeFavorite(rec.song.id);
      } else {
        await saveFavorite({
          songId: rec.song.id,
          song: rec.song,
          savedAt: Date.now(),
          sourceTitle: profile?.filename,
          sourceMode: rec.mode,
        });
      }
      setFavorites(await getAllFavorites());
    },
    [favoriteIds, profile]
  );

  const handleRemoveFavoriteById = useCallback(async (songId: string) => {
    await removeFavorite(songId);
    setFavorites(await getAllFavorites());
  }, []);

  const handleLoadHistoryEntry = useCallback(
    (entry: HistoryEntry) => {
      releaseObjectUrl();
      setPreviewUrl(entry.thumbnailDataUrl || null);
      setProfile(entry.profile);
      setMode(entry.mode);
      setGenreFilter(entry.genreFilter);
      setError(null);
      setActiveTab('studio');
    },
    [releaseObjectUrl]
  );

  const handleDeleteHistoryEntry = useCallback(async (id: string) => {
    await deleteHistoryEntry(id);
    setHistory(await getAllHistory());
  }, []);

  const handleClearHistory = useCallback(async () => {
    await clearAllHistory();
    setHistory([]);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#111110]">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Seleccionar fotografía para analizar"
      />

      <OfflineBanner />

      <HeaderNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        favoritesCount={favorites.length}
        historyCount={history.length}
        onQuickUpload={handleTriggerUpload}
      />

      <main className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6 md:pt-10 md:pb-16 lg:px-8">
        {activeTab === 'studio' && (
          <div className="space-y-8">
            {/* Editorial intro header */}
            <header className="max-w-2xl space-y-2">
              <h1 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-tight text-[#111110]">
                Encuentra la canción que suena como tu foto.
              </h1>
              <p className="text-sm leading-relaxed text-[#5F5E59] sm:text-base">
                Análisis cromático y emocional directo en tu dispositivo. Sin cuentas, sin API keys y sin subir imágenes a ningún servidor.
              </p>
            </header>

            {/* Primary 2-Column Editorial Studio Split */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left: Photo Upload, Preview & Visual Fingerprint */}
              <div className="lg:col-span-5">
                <PhotoStage
                  previewUrl={previewUrl}
                  profile={profile}
                  isAnalyzing={isAnalyzing}
                  error={error}
                  samples={SAMPLE_PHOTOS}
                  onTriggerUpload={handleTriggerUpload}
                  onFileDrop={(f) => void handleAnalyzeFile(f)}
                  onSelectSample={(s) => void handleSelectSample(s)}
                />
              </div>

              {/* Right: Mode Toggle, 10-Genre Filter & Ranked Recommendations */}
              <section aria-label="Recomendaciones musicales" className="space-y-6 lg:col-span-7">
                {/* Mode Toggle: MATCH vs CONTRASTE */}
                <div className="flex flex-col gap-3 border-b border-[#E4E1D9] pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div
                    role="group"
                    aria-label="Modo de recomendación"
                    className="inline-flex w-full rounded-xl bg-[#EAE7E0] p-1 sm:w-auto"
                  >
                    <button
                      type="button"
                      onClick={() => setMode('MATCH')}
                      aria-pressed={mode === 'MATCH'}
                      className={`min-h-[40px] flex-1 whitespace-nowrap rounded-lg px-5 text-xs font-semibold tracking-wide transition-colors sm:flex-none ${
                        mode === 'MATCH'
                          ? 'bg-[#FFFFFF] text-[#111110] shadow-xs'
                          : 'text-[#5F5E59] hover:text-[#111110]'
                      }`}
                    >
                      MATCH
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('CONTRASTE')}
                      aria-pressed={mode === 'CONTRASTE'}
                      className={`min-h-[40px] flex-1 whitespace-nowrap rounded-lg px-5 text-xs font-semibold tracking-wide transition-colors sm:flex-none ${
                        mode === 'CONTRASTE'
                          ? 'bg-[#111110] text-[#F7F6F3] shadow-xs'
                          : 'text-[#5F5E59] hover:text-[#111110]'
                      }`}
                    >
                      CONTRASTE
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed text-[#5F5E59] sm:text-right">
                    {mode === 'MATCH'
                      ? 'Armonía directa con la luz, color y atmósfera.'
                      : 'Contrapunto sonoro que invierte la energía visual.'}
                  </p>
                </div>

                {/* 10 Music Genres Filter Bar */}
                <div className="space-y-2.5">
                  <div
                    role="group"
                    aria-label="Filtrar por género musical"
                    className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
                  >
                    {GENRE_OPTIONS.map((g) => {
                      const isActive = genreFilter === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGenreFilter(g)}
                          aria-pressed={isActive}
                          className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D63626] ${
                            isActive
                              ? 'border-[#111110] bg-[#111110] text-[#F7F6F3]'
                              : 'border-[#E4E1D9] bg-[#FFFFFF] text-[#5F5E59] hover:border-[#111110] hover:text-[#111110]'
                          }`}
                        >
                          {g}
                        </button>
                      );
                    })}
                  </div>

                  {profile && (
                    <p className="text-xs text-[#7A7872]">
                      <span className="font-mono tabular-nums text-[#111110]">
                        {recommendations.length}
                      </span>{' '}
                      recomendaciones · Modo{' '}
                      <span className="font-medium text-[#111110]">{mode}</span> · Género{' '}
                      <span className="font-medium text-[#111110]">{genreFilter}</span>
                    </p>
                  )}
                </div>

                {/* Ranked Track Feed */}
                {!profile ? (
                  <div className="rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] px-6 py-14 text-center">
                    <p className="font-display text-base font-semibold text-[#111110]">
                      Esperando una fotografía
                    </p>
                    <p className="mt-1.5 text-sm text-[#5F5E59]">
                      Sube una imagen o elige una referencia a la izquierda para calcular las coincidencias.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#E4E1D9] bg-[#FFFFFF] px-5 py-2 sm:px-7 sm:py-3">
                    {recommendations.map((rec) => (
                      <SongRow
                        key={`${mode}-${genreFilter}-${rec.song.id}`}
                        recommendation={rec}
                        isFavorite={favoriteIds.has(rec.song.id)}
                        onToggleFavorite={(r) => void handleToggleFavorite(r)}
                      />
                    ))}
                  </div>
                )}

                <p className="text-xs leading-relaxed text-[#7A7872]">
                  Los enlaces abren búsquedas oficiales en cada plataforma. VIBE AI no almacena ni reproduce música con derechos de autor.
                </p>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <FavoritesView
            favorites={favorites}
            onRemoveFavorite={(id) => void handleRemoveFavoriteById(id)}
            onGoToStudio={() => setActiveTab('studio')}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            history={history}
            onLoadEntry={handleLoadHistoryEntry}
            onDeleteEntry={(id) => void handleDeleteHistoryEntry(id)}
            onClearAll={() => void handleClearHistory()}
            onGoToStudio={() => setActiveTab('studio')}
          />
        )}

        {activeTab === 'audit' && <AuditView />}
      </main>
    </div>
  );
}
