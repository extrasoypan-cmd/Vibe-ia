import { SONG_CATALOG } from '../data/songCatalog';
import type {
  GenreFilter,
  PlatformLinks,
  RecommendationMode,
  Song,
  SongRecommendation,
  VibeVector,
  VisualProfile,
} from '../types/vibe';

const VECTOR_KEYS: Array<keyof VibeVector> = [
  'energy',
  'valence',
  'warmth',
  'brightness',
  'tension',
  'acousticness',
];

const MATCH_WEIGHTS: Record<keyof VibeVector, number> = {
  energy: 1.35,
  valence: 1.2,
  warmth: 1.15,
  brightness: 1.0,
  tension: 1.1,
  acousticness: 0.9,
};

export function buildOfficialPlatformLinks(artist: string, title: string): PlatformLinks {
  const query = encodeURIComponent(`${artist} ${title}`.trim());
  return {
    spotify: `https://open.spotify.com/search/${query}`,
    youtubeMusic: `https://music.youtube.com/search?q=${query}`,
    appleMusic: `https://music.apple.com/search?term=${query}`,
    youtube: `https://www.youtube.com/results?search_query=${query}`,
  };
}

/**
 * In MATCH mode, targets the photo's real visual vector directly.
 * In CONTRASTE mode, inverts the emotional/sonic poles for intentional cinematic counterpoint.
 */
export function getTargetVector(source: VibeVector, mode: RecommendationMode): VibeVector {
  if (mode === 'MATCH') return { ...source };
  return {
    energy: 1 - source.energy,
    valence: 1 - source.valence,
    warmth: 1 - source.warmth,
    brightness: 1 - source.brightness,
    tension: 1 - source.tension,
    acousticness: 1 - source.acousticness,
  };
}

function vectorSimilarity(a: VibeVector, b: VibeVector): number {
  let weightedSqDiff = 0;
  let totalWeight = 0;
  for (const key of VECTOR_KEYS) {
    const w = MATCH_WEIGHTS[key];
    const diff = a[key] - b[key];
    weightedSqDiff += w * diff * diff;
    totalWeight += w;
  }
  const distance = Math.sqrt(weightedSqDiff / totalWeight); // 0..1
  return Math.max(0, Math.min(1, 1 - distance));
}

function cueOverlapScore(photoCues: string[], songCues: string[]): { ratio: number; shared: string[] } {
  if (photoCues.length === 0 || songCues.length === 0) return { ratio: 0, shared: [] };
  const setB = new Set(songCues.map((c) => c.toLowerCase()));
  const shared = photoCues.filter((c) => setB.has(c.toLowerCase()));
  return {
    ratio: shared.length / Math.max(1, Math.min(photoCues.length, 4)),
    shared,
  };
}

function buildRationale(
  profile: VisualProfile,
  song: Song,
  mode: RecommendationMode,
  sharedCues: string[]
): string {
  const { metrics } = profile;
  const warmthDesc =
    metrics.warmth > 0.58
      ? 'la calidez'
      : metrics.warmth < 0.42
        ? 'la frialdad cromática'
        : 'el equilibrio térmico';
  const lightDesc =
    metrics.brightness < 0.34 ? 'sombra profunda' : metrics.brightness > 0.66 ? 'alta luminosidad' : 'luz media';

  if (mode === 'MATCH') {
    if (sharedCues.length >= 2) {
      return `Conecta con ${sharedCues.slice(0, 2).join(' y ')} detectados en tu foto, reforzando ${warmthDesc} y la ${lightDesc}.`;
    }
    if (sharedCues.length === 1) {
      return `Acompaña el carácter ${sharedCues[0]} de la imagen: ${song.character}`;
    }
    return `Alinea su energía sonora con ${warmthDesc} y la ${lightDesc} medidas en el encuadre (${song.bpm} BPM).`;
  }

  // CONTRASTE rationale: explain the deliberate opposite tension
  const energyDelta = Math.abs(profile.vector.energy - song.vector.energy);
  const warmthDelta = Math.abs(profile.vector.warmth - song.vector.warmth);

  if (energyDelta >= 0.38) {
    const dir = song.vector.energy > profile.vector.energy ? 'energía expansiva' : 'calma contenida';
    return `Rompe el ritmo visual de la foto aportando ${dir} (${song.bpm} BPM) frente a su ${lightDesc}.`;
  }
  if (warmthDelta >= 0.32) {
    const opp = song.vector.warmth > profile.vector.warmth ? 'calidez melódica' : 'atmósfera fría';
    return `Crea contrapunto sensorial: opone ${opp} frente a ${warmthDesc} dominante en la fotografía.`;
  }
  return `Propone un giro narrativo de ${song.genre} que contrasta la atmósfera medida (${song.bpm} BPM).`;
}

export function recommendSongs(
  profile: VisualProfile,
  options: {
    mode: RecommendationMode;
    genre?: GenreFilter;
    limit?: number;
    catalog?: Song[];
  }
): SongRecommendation[] {
  const { mode, genre = 'Todos', limit = 12, catalog = SONG_CATALOG } = options;
  const target = getTargetVector(profile.vector, mode);

  const filtered = genre === 'Todos' ? catalog : catalog.filter((s) => s.genre === genre);

  const scored = filtered.map((song) => {
    const sim = vectorSimilarity(target, song.vector);
    const overlap = cueOverlapScore(profile.cues, song.cues);

    // In MATCH mode, reward shared visual cues. In CONTRASTE mode, reward *different* cues.
    const cueComponent = mode === 'MATCH' ? overlap.ratio * 0.14 : (1 - overlap.ratio) * 0.1;
    const rawScore = Math.max(0.05, Math.min(0.99, sim * 0.88 + cueComponent));
    const affinity = Math.round(rawScore * 100);

    return {
      song,
      affinity,
      rawScore,
      sharedCues: overlap.shared,
    };
  });

  scored.sort((a, b) => {
    if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
    return a.song.title.localeCompare(b.song.title);
  });

  return scored.slice(0, limit).map((item, idx) => ({
    song: item.song,
    rank: idx + 1,
    affinity: item.affinity,
    mode,
    rationale: buildRationale(profile, item.song, mode, item.sharedCues),
    links: buildOfficialPlatformLinks(item.song.artist, item.song.title),
  }));
}
