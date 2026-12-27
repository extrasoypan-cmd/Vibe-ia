export const MUSIC_GENRES = [
  'Rock',
  'Pop',
  'Indie',
  'Electrónica',
  'Hip-Hop',
  'R&B / Soul',
  'Jazz',
  'Lo-Fi / Ambient',
  'Reggaetón / Urbano',
  'Alternativo / Folk',
] as const;

export type MusicGenre = (typeof MUSIC_GENRES)[number];
export type GenreFilter = 'Todos' | MusicGenre;
export type RecommendationMode = 'MATCH' | 'CONTRASTE';

export interface ColorSwatch {
  hex: string;
  name: string;
  ratio: number; // 0..1
  rgb: [number, number, number];
}

export interface VibeVector {
  energy: number;       // 0..1 (calma -> intensa)
  valence: number;      // 0..1 (melancólica -> luminosa)
  warmth: number;       // 0..1 (fría -> cálida)
  brightness: number;   // 0..1 (nocturna -> diurna)
  tension: number;      // 0..1 (serena -> dramática)
  acousticness: number; // 0..1 (sintética/eléctrica -> orgánica/acústica)
}

export interface VisualMetrics {
  brightness: number;    // 0..1
  contrast: number;      // 0..1
  saturation: number;    // 0..1
  colorfulness: number;  // 0..1
  warmth: number;        // 0..1
  edgeDensity: number;   // 0..1
  shadowRatio: number;   // 0..1
  highlightRatio: number;// 0..1
  symmetry: number;      // 0..1
  centerFocus: number;   // 0..1
  skyRatio: number;      // 0..1
  foliageRatio: number;  // 0..1
  goldenRatio: number;   // 0..1
  neonRatio: number;     // 0..1
  isMonochrome: boolean;
}

export interface VisualProfile {
  filename: string;
  width: number;
  height: number;
  analyzedAt: number;
  processingMs: number;
  palette: ColorSwatch[];
  metrics: VisualMetrics;
  vector: VibeVector;
  cues: string[];
  atmosphereTitle: string;
  atmosphereSummary: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  year: number;
  genre: MusicGenre;
  bpm: number;
  vector: VibeVector;
  cues: string[];
  character: string;
}

export interface PlatformLinks {
  spotify: string;
  youtubeMusic: string;
  appleMusic: string;
  youtube: string;
}

export interface SongRecommendation {
  song: Song;
  rank: number;
  affinity: number; // 0..100 integer
  mode: RecommendationMode;
  rationale: string;
  links: PlatformLinks;
}

export interface FavoriteEntry {
  songId: string;
  song: Song;
  savedAt: number;
  sourceTitle?: string;
  sourceMode?: RecommendationMode;
}

export interface HistoryEntry {
  id: string;
  createdAt: number;
  filename: string;
  thumbnailDataUrl: string;
  profile: VisualProfile;
  mode: RecommendationMode;
  genreFilter: GenreFilter;
  topTrack: {
    id: string;
    title: string;
    artist: string;
    genre: MusicGenre;
    affinity: number;
  };
}

export interface SamplePhoto {
  id: string;
  label: string;
  shortLabel?: string;
  caption: string;
  url: string;
}
