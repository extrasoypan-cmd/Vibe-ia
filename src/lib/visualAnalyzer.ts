import type { ColorSwatch, VibeVector, VisualMetrics, VisualProfile } from '../types/vibe';

const clamp01 = (v: number): number => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h * 60, s, l];
}

export function nameSpanishColor(r: number, g: number, b: number): string {
  const [h, s, l] = rgbToHsl(r, g, b);
  if (l < 0.14) return 'Carbón';
  if (l > 0.89 && s < 0.18) return 'Marfil';
  if (s < 0.11) {
    if (l < 0.35) return 'Grafito';
    if (l < 0.65) return 'Piedra';
    return 'Niebla';
  }
  if (h < 18 || h >= 342) return l < 0.42 ? 'Vino' : s > 0.55 ? 'Coral' : 'Terracota';
  if (h < 42) return l < 0.42 ? 'Cobre' : 'Ámbar';
  if (h < 68) return l < 0.5 ? 'Ocre' : 'Dorado';
  if (h < 152) return l < 0.34 ? 'Bosque' : s < 0.35 ? 'Salvia' : 'Esmeralda';
  if (h < 200) return l < 0.36 ? 'Petróleo' : 'Turquesa';
  if (h < 248) return l < 0.32 ? 'Noche' : 'Cobalto';
  if (h < 292) return l < 0.36 ? 'Índigo' : 'Lavanda';
  return l < 0.42 ? 'Ciruela' : 'Rosa';
}

function colorDistSq(a: [number, number, number], b: [number, number, number]): number {
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  // Perceptually weighted RGB distance
  return dr * dr * 0.299 + dg * dg * 0.587 + db * db * 0.114;
}

/**
 * Deterministic k-means color quantization using sampled pixels.
 * Keeps memory and CPU tiny for Android devices.
 */
export function extractDominantPalette(
  samples: Array<[number, number, number]>,
  k = 5
): ColorSwatch[] {
  if (samples.length === 0) {
    return [{ hex: '#808080', name: 'Piedra', ratio: 1, rgb: [128, 128, 128] }];
  }

  // Deterministic farthest-point seeding starting from the median luminance pixel
  const sortedByLum = [...samples].sort(
    (a, b) => 0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2] - (0.299 * b[0] + 0.587 * b[1] + 0.114 * b[2])
  );
  const centroids: Array<[number, number, number]> = [
    sortedByLum[Math.floor(sortedByLum.length * 0.5)],
  ];

  while (centroids.length < k && centroids.length < samples.length) {
    let bestIdx = 0;
    let bestDist = -1;
    for (let i = 0; i < samples.length; i++) {
      let minD = Infinity;
      for (let c = 0; c < centroids.length; c++) {
        const d = colorDistSq(samples[i], centroids[c]);
        if (d < minD) minD = d;
      }
      if (minD > bestDist) {
        bestDist = minD;
        bestIdx = i;
      }
    }
    centroids.push(samples[bestIdx]);
  }

  const assignments = new Int32Array(samples.length);
  const iterations = 6;

  for (let iter = 0; iter < iterations; iter++) {
    const sumR = new Float64Array(centroids.length);
    const sumG = new Float64Array(centroids.length);
    const sumB = new Float64Array(centroids.length);
    const counts = new Int32Array(centroids.length);

    for (let i = 0; i < samples.length; i++) {
      const px = samples[i];
      let bestC = 0;
      let bestD = Infinity;
      for (let c = 0; c < centroids.length; c++) {
        const d = colorDistSq(px, centroids[c]);
        if (d < bestD) {
          bestD = d;
          bestC = c;
        }
      }
      assignments[i] = bestC;
      sumR[bestC] += px[0];
      sumG[bestC] += px[1];
      sumB[bestC] += px[2];
      counts[bestC]++;
    }

    for (let c = 0; c < centroids.length; c++) {
      if (counts[c] > 0) {
        centroids[c] = [
          sumR[c] / counts[c],
          sumG[c] / counts[c],
          sumB[c] / counts[c],
        ];
      }
    }
  }

  const counts = new Int32Array(centroids.length);
  for (let i = 0; i < assignments.length; i++) counts[assignments[i]]++;

  const rawSwatches: ColorSwatch[] = centroids
    .map((rgb, idx) => {
      const r = Math.round(rgb[0]);
      const g = Math.round(rgb[1]);
      const b = Math.round(rgb[2]);
      return {
        hex: rgbToHex(r, g, b),
        name: nameSpanishColor(r, g, b),
        ratio: counts[idx] / samples.length,
        rgb: [r, g, b] as [number, number, number],
      };
    })
    .filter((s) => s.ratio > 0)
    .sort((a, b) => b.ratio - a.ratio);

  const totalRatio = rawSwatches.reduce((acc, s) => acc + s.ratio, 0) || 1;
  return rawSwatches.map((s) => ({ ...s, ratio: s.ratio / totalRatio }));
}

function deriveSceneCues(metrics: VisualMetrics, palette: ColorSwatch[]): string[] {
  const cues: string[] = [];

  if (metrics.isMonochrome) {
    cues.push('monocromo');
  }
  if (metrics.brightness < 0.34) {
    cues.push('nocturno');
  } else if (metrics.brightness > 0.66) {
    cues.push('luminoso');
  }

  if (metrics.goldenRatio > 0.14 && metrics.warmth > 0.54) {
    cues.push('atardecer');
  }
  if (
    metrics.neonRatio > 0.018 &&
    metrics.brightness < 0.42 &&
    metrics.shadowRatio > 0.35
  ) {
    cues.push('urbano');
    cues.push('neón');
  }
  if (metrics.foliageRatio > 0.18) {
    cues.push('naturaleza');
  }
  if (metrics.skyRatio > 0.2) {
    cues.push('horizonte');
  }
  if (metrics.warmth > 0.58) {
    cues.push('cálido');
  } else if (metrics.warmth < 0.42) {
    cues.push('frío');
  }

  if (metrics.contrast > 0.28) {
    cues.push('alto contraste');
  } else if (metrics.contrast < 0.16) {
    cues.push('bruma');
  }

  if (metrics.saturation < 0.24 && !metrics.isMonochrome) {
    cues.push('melancólico');
  } else if (metrics.saturation > 0.52) {
    cues.push('vibrante');
  }

  if (metrics.edgeDensity > 0.28) {
    cues.push('textura rica');
  } else if (metrics.edgeDensity < 0.13) {
    cues.push('minimalista');
  }

  if (metrics.symmetry > 0.72) {
    cues.push('simétrico');
  }

  const dominantName = palette[0]?.name.toLowerCase();
  if (dominantName && (dominantName === 'cobalto' || dominantName === 'petróleo' || dominantName === 'turquesa')) {
    if (!cues.includes('agua')) cues.push('agua');
  }

  if (cues.length === 0) {
    cues.push('equilibrado', 'editorial');
  }

  return Array.from(new Set(cues)).slice(0, 6);
}

function buildAtmosphereCopy(metrics: VisualMetrics, cues: string[], palette: ColorSwatch[]): {
  title: string;
  summary: string;
} {
  const dominant = palette[0]?.name.toLowerCase() ?? 'neutro';
  const secondary = palette[1]?.name.toLowerCase();
  const colorPhrase = secondary && secondary !== dominant ? `${dominant} y ${secondary}` : dominant;

  let title = 'Atmósfera equilibrada';
  if (cues.includes('atardecer')) title = 'Hora dorada y calma cálida';
  else if (cues.includes('nocturno') && (cues.includes('urbano') || cues.includes('neón'))) {
    title = 'Pulso nocturno y reflejos urbanos';
  } else if (cues.includes('nocturno')) title = 'Penumbra íntima y contraste profundo';
  else if (cues.includes('naturaleza') && cues.includes('bruma')) title = 'Bosque sereno entre bruma';
  else if (cues.includes('naturaleza')) title = 'Energía orgánica y aire abierto';
  else if (cues.includes('monocromo')) title = 'Tensión editorial en blanco y negro';
  else if (cues.includes('vibrante') && metrics.contrast > 0.24) title = 'Color vibrante y ritmo visual';
  else if (cues.includes('frío') && metrics.brightness < 0.5) title = 'Melancolía fría y atmósfera contenida';
  else if (cues.includes('luminoso') && metrics.warmth > 0.55) title = 'Luz abierta y calidez diurna';

  const lightWord =
    metrics.brightness < 0.34 ? 'iluminación baja' : metrics.brightness > 0.66 ? 'alta luminosidad' : 'luz media';
  const tempWord =
    metrics.warmth > 0.58 ? 'temperatura cálida' : metrics.warmth < 0.42 ? 'temperatura fría' : 'balance térmico neutro';
  const contrastWord =
    metrics.contrast > 0.28 ? 'contraste marcado' : metrics.contrast < 0.16 ? 'contraste suave' : 'contraste moderado';

  const summary = `Domina una paleta ${colorPhrase} con ${lightWord}, ${tempWord} y ${contrastWord}. El motor deriva una huella de energía ${Math.round(
    (metrics.saturation * 0.45 + metrics.contrast * 0.3 + metrics.edgeDensity * 0.25) * 100
  )}% para seleccionar pistas que dialoguen con la imagen.`;

  return { title, summary };
}

/**
 * Pure pixel-level visual analyzer. Zero DOM dependencies so it runs
 * identically in browsers and in Node unit tests.
 */
export function analyzePixelBuffer(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  originalWidth: number,
  originalHeight: number,
  filename: string
): VisualProfile {
  const startMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const totalPixels = Math.max(1, width * height);
  const lumGrid = new Float32Array(totalPixels);

  let sumLum = 0;
  let sumLumSq = 0;
  let sumSat = 0;
  let sumWarm = 0;
  let shadowCount = 0;
  let highlightCount = 0;
  let skyCount = 0;
  let foliageCount = 0;
  let goldenCount = 0;
  let neonCount = 0;

  // Hasler-Süsstrunk colorfulness accumulators
  let sumRG = 0;
  let sumRGSq = 0;
  let sumYB = 0;
  let sumYBSq = 0;

  const paletteSamples: Array<[number, number, number]> = [];
  const sampleStride = Math.max(1, Math.floor(totalPixels / 1200));

  for (let y = 0; y < height; y++) {
    const isTopHalf = y < height * 0.5;
    for (let x = 0; x < width; x++) {
      const pIdx = y * width + x;
      const i = pIdx * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      lumGrid[pIdx] = lum;
      sumLum += lum;
      sumLumSq += lum * lum;
      if (lum < 0.2) shadowCount++;
      if (lum > 0.8) highlightCount++;

      const [h, s] = rgbToHsl(r, g, b);
      sumSat += s;

      // Opponent color warmth normalized to [0..1]
      const rg = r - g;
      const yb = 0.5 * (r + g) - b;
      sumRG += rg;
      sumRGSq += rg * rg;
      sumYB += yb;
      sumYBSq += yb * yb;

      const warmPixel = 0.5 + ((r - b) / 255) * 0.5 + ((g - b) / 255) * 0.14;
      sumWarm += warmPixel;

      if (isTopHalf && lum > 0.35 && ((h >= 185 && h <= 245 && s > 0.14) || (s < 0.16 && lum > 0.65))) {
        skyCount++;
      }
      if (h >= 70 && h <= 165 && s > 0.14 && lum > 0.08 && lum < 0.75) {
        foliageCount++;
      }
      if (h >= 12 && h <= 54 && s > 0.32 && lum > 0.26 && lum < 0.88) {
        goldenCount++;
      }
      if (
        s > 0.42 &&
        lum > 0.22 &&
        ((h >= 190 && h <= 245) || (h >= 275 && h <= 345))
      ) {
        neonCount++;
      }

      if (pIdx % sampleStride === 0) {
        paletteSamples.push([r, g, b]);
      }
    }
  }

  const meanLum = sumLum / totalPixels;
  const varianceLum = Math.max(0, sumLumSq / totalPixels - meanLum * meanLum);
  const rmsContrast = clamp01(Math.sqrt(varianceLum) * 2.15);
  const meanSat = clamp01(sumSat / totalPixels);
  const meanWarmth = clamp01(sumWarm / totalPixels);

  // Hasler-Süsstrunk colorfulness normalized approximately to [0..1]
  const meanRG = sumRG / totalPixels;
  const stdRG = Math.sqrt(Math.max(0, sumRGSq / totalPixels - meanRG * meanRG));
  const meanYB = sumYB / totalPixels;
  const stdYB = Math.sqrt(Math.max(0, sumYBSq / totalPixels - meanYB * meanYB));
  const rawColorfulness = Math.sqrt(stdRG * stdRG + stdYB * stdYB) + 0.3 * Math.sqrt(meanRG * meanRG + meanYB * meanYB);
  const colorfulness = clamp01(rawColorfulness / 108);

  // Sobel edge density & center focus
  let edgeSum = 0;
  let centerEdgeSum = 0;
  let centerEdgeCount = 0;
  const cxStart = Math.floor(width * 0.25);
  const cxEnd = Math.floor(width * 0.75);
  const cyStart = Math.floor(height * 0.25);
  const cyEnd = Math.floor(height * 0.75);

  if (width >= 3 && height >= 3) {
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const tl = lumGrid[(y - 1) * width + (x - 1)];
        const tc = lumGrid[(y - 1) * width + x];
        const tr = lumGrid[(y - 1) * width + (x + 1)];
        const ml = lumGrid[y * width + (x - 1)];
        const mr = lumGrid[y * width + (x + 1)];
        const bl = lumGrid[(y + 1) * width + (x - 1)];
        const bc = lumGrid[(y + 1) * width + x];
        const br = lumGrid[(y + 1) * width + (x + 1)];

        const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        const sobelMag = Math.min(1, Math.hypot(gx, gy) * 0.55);
        const centerLum = lumGrid[y * width + x];
        const fineGrad = Math.min(
          1,
          (Math.abs(centerLum - mr) + Math.abs(centerLum - bc)) * 0.65
        );
        const mag = sobelMag * 0.7 + fineGrad * 0.3;
        edgeSum += mag;
        if (x >= cxStart && x < cxEnd && y >= cyStart && y < cyEnd) {
          centerEdgeSum += mag;
          centerEdgeCount++;
        }
      }
    }
  }
  const edgePixels = Math.max(1, (width - 2) * (height - 2));
  const edgeDensity = clamp01(edgeSum / edgePixels);
  const centerEdgeMean = centerEdgeSum / Math.max(1, centerEdgeCount);
  const centerFocus = clamp01(0.5 + (centerEdgeMean - edgeDensity) * 1.8);

  // Horizontal mirror symmetry score
  let symDiffSum = 0;
  let symCount = 0;
  const halfW = Math.floor(width / 2);
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < halfW; x += 2) {
      symDiffSum += Math.abs(lumGrid[y * width + x] - lumGrid[y * width + (width - 1 - x)]);
      symCount++;
    }
  }
  const symmetry = clamp01(1 - (symDiffSum / Math.max(1, symCount)) * 1.7);

  const isMonochrome = colorfulness < 0.095 && meanSat < 0.095;

  const metrics: VisualMetrics = {
    brightness: clamp01(meanLum),
    contrast: rmsContrast,
    saturation: meanSat,
    colorfulness,
    warmth: meanWarmth,
    edgeDensity,
    shadowRatio: clamp01(shadowCount / totalPixels),
    highlightRatio: clamp01(highlightCount / totalPixels),
    symmetry,
    centerFocus,
    skyRatio: clamp01(skyCount / (totalPixels * 0.5)),
    foliageRatio: clamp01(foliageCount / totalPixels),
    goldenRatio: clamp01(goldenCount / totalPixels),
    neonRatio: clamp01(neonCount / totalPixels),
    isMonochrome,
  };

  const palette = extractDominantPalette(paletteSamples, 5);

  // Derive the 6D musical-emotional VibeVector strictly from measured metrics
  const energy = clamp01(
    colorfulness * 0.34 +
      metrics.contrast * 0.28 +
      metrics.edgeDensity * 0.22 +
      metrics.neonRatio * 0.45 +
      (1 - metrics.shadowRatio * 0.25) * 0.12 -
      metrics.foliageRatio * 0.12
  );

  const valence = clamp01(
    metrics.brightness * 0.42 +
      metrics.warmth * 0.28 +
      colorfulness * 0.24 +
      metrics.goldenRatio * 0.35 -
      metrics.shadowRatio * 0.24 -
      (isMonochrome ? 0.14 : 0)
  );

  const tension = clamp01(
    metrics.contrast * 0.4 +
      metrics.shadowRatio * 0.32 +
      metrics.edgeDensity * 0.2 +
      (1 - metrics.warmth) * 0.12 +
      metrics.neonRatio * 0.2
  );

  const acousticness = clamp01(
    metrics.foliageRatio * 0.55 +
      (1 - metrics.neonRatio) * 0.28 +
      (1 - metrics.edgeDensity) * 0.14 +
      metrics.warmth * 0.22 +
      (isMonochrome ? 0.15 : 0) -
      colorfulness * 0.18
  );

  const vector: VibeVector = {
    energy,
    valence,
    warmth: metrics.warmth,
    brightness: metrics.brightness,
    tension,
    acousticness,
  };

  const cues = deriveSceneCues(metrics, palette);
  const { title: atmosphereTitle, summary: atmosphereSummary } = buildAtmosphereCopy(metrics, cues, palette);
  const endMs = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    filename,
    width: originalWidth,
    height: originalHeight,
    analyzedAt: Date.now(),
    processingMs: Math.max(1, Math.round(endMs - startMs)),
    palette,
    metrics,
    vector,
    cues,
    atmosphereTitle,
    atmosphereSummary,
  };
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo decodificar la fotografía en el dispositivo.'));
    img.src = src;
  });
}

function extractFromImage(img: HTMLImageElement, filename: string): {
  profile: VisualProfile;
  thumbnailDataUrl: string;
} {
  const maxDim = 128;
  const srcW = img.naturalWidth || img.width;
  const srcH = img.naturalHeight || img.height;
  const scale = Math.min(1, maxDim / Math.max(srcW, srcH, 1));
  const w = Math.max(16, Math.round(srcW * scale));
  const h = Math.max(16, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('El navegador no permite procesar imágenes con Canvas 2D.');

  ctx.drawImage(img, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const profile = analyzePixelBuffer(imageData.data, w, h, srcW, srcH, filename);

  // Build compact thumbnail <= 160px JPEG to keep IndexedDB tiny on Android
  const thumbMax = 160;
  const tScale = Math.min(1, thumbMax / Math.max(srcW, srcH, 1));
  const tw = Math.max(32, Math.round(srcW * tScale));
  const th = Math.max(32, Math.round(srcH * tScale));
  const tCanvas = document.createElement('canvas');
  tCanvas.width = tw;
  tCanvas.height = th;
  const tCtx = tCanvas.getContext('2d');
  let thumbnailDataUrl = '';
  if (tCtx) {
    tCtx.drawImage(img, 0, 0, tw, th);
    thumbnailDataUrl = tCanvas.toDataURL('image/jpeg', 0.72);
  }

  return { profile, thumbnailDataUrl };
}

export async function analyzeImageFile(file: File): Promise<{
  profile: VisualProfile;
  previewUrl: string;
  thumbnailDataUrl: string;
}> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Selecciona un archivo de imagen válido (JPG, PNG, WebP o HEIC compatible).');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objectUrl);
    const { profile, thumbnailDataUrl } = extractFromImage(img, file.name);
    return { profile, previewUrl: objectUrl, thumbnailDataUrl };
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    throw err;
  }
}

export async function analyzeImageUrl(url: string, filename: string): Promise<{
  profile: VisualProfile;
  previewUrl: string;
  thumbnailDataUrl: string;
}> {
  const img = await loadImageElement(url);
  const { profile, thumbnailDataUrl } = extractFromImage(img, filename);
  return { profile, previewUrl: url, thumbnailDataUrl };
}
