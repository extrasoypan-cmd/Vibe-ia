import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzePixelBuffer, nameSpanishColor, rgbToHex } from './visualAnalyzer';

function makeSolidBuffer(width: number, height: number, r: number, g: number, b: number): Uint8ClampedArray {
  const buf = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    buf[i * 4] = r;
    buf[i * 4 + 1] = g;
    buf[i * 4 + 2] = b;
    buf[i * 4 + 3] = 255;
  }
  return buf;
}

function makeSunsetBuffer(width: number, height: number): Uint8ClampedArray {
  const buf = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    const t = y / (height - 1);
    const r = Math.round(t < 0.6 ? 245 - t * 40 : 40);
    const g = Math.round(t < 0.6 ? 140 + (0.5 - Math.abs(0.3 - t)) * 90 : 28);
    const b = Math.round(t < 0.6 ? 60 : 24);
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      buf[i] = Math.min(255, Math.max(0, r));
      buf[i + 1] = Math.min(255, Math.max(0, g));
      buf[i + 2] = Math.min(255, Math.max(0, b));
      buf[i + 3] = 255;
    }
  }
  return buf;
}

function makeCheckerboardMono(width: number, height: number): Uint8ClampedArray {
  const buf = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const v = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 === 0 ? 15 : 240;
      const i = (y * width + x) * 4;
      buf[i] = v;
      buf[i + 1] = v;
      buf[i + 2] = v;
      buf[i + 3] = 255;
    }
  }
  return buf;
}

test('rgbToHex and nameSpanishColor handle core tones accurately', () => {
  assert.equal(rgbToHex(214, 54, 38), '#D63626');
  assert.equal(nameSpanishColor(10, 10, 12), 'Carbón');
  assert.equal(nameSpanishColor(245, 245, 242), 'Marfil');
  assert.equal(nameSpanishColor(235, 165, 50), 'Ámbar');
});

test('analyzePixelBuffer detects warm sunset atmosphere and bounded vector', () => {
  const profile = analyzePixelBuffer(makeSunsetBuffer(32, 32), 32, 32, 1600, 1200, 'atardecer.jpg');
  assert.equal(profile.filename, 'atardecer.jpg');
  assert.equal(profile.width, 1600);
  assert.ok(profile.palette.length >= 2);
  assert.ok(profile.metrics.warmth > 0.65, `Expected warm > 0.65, got ${profile.metrics.warmth}`);
  assert.ok(profile.cues.includes('atardecer'), `Expected 'atardecer' in cues: ${profile.cues.join(', ')}`);
  assert.ok(!profile.cues.includes('neón'), `Sunset must not trigger neón cue: ${profile.cues.join(', ')}`);
  assert.ok(!profile.cues.includes('urbano'), `Sunset must not trigger urbano cue: ${profile.cues.join(', ')}`);

  for (const val of Object.values(profile.vector)) {
    assert.ok(val >= 0 && val <= 1, `Vector value out of bounds: ${val}`);
  }
});

test('analyzePixelBuffer detects dark urban scene with cobalt neon accents', () => {
  const w = 32;
  const h = 32;
  const buf = makeSolidBuffer(w, h, 14, 18, 26);
  // Add cobalt blue neon glow accent (~8% of pixels)
  for (let y = 14; y < 22; y++) {
    for (let x = 10; x < 20; x++) {
      const i = (y * w + x) * 4;
      buf[i] = 48;
      buf[i + 1] = 132;
      buf[i + 2] = 240;
    }
  }
  const night = analyzePixelBuffer(buf, w, h, 1200, 900, 'neon.jpg');
  assert.ok(night.cues.includes('nocturno'));
  assert.ok(night.cues.includes('neón'), `Expected 'neón' in cues: ${night.cues.join(', ')}`);
  assert.ok(night.cues.includes('urbano'), `Expected 'urbano' in cues: ${night.cues.join(', ')}`);
});

test('analyzePixelBuffer detects dark nocturnal frame vs bright frame', () => {
  const dark = analyzePixelBuffer(makeSolidBuffer(24, 24, 15, 20, 42), 24, 24, 800, 600, 'noche.jpg');
  const bright = analyzePixelBuffer(makeSolidBuffer(24, 24, 238, 224, 190), 24, 24, 800, 600, 'dia.jpg');
  assert.ok(dark.metrics.brightness < 0.2);
  assert.ok(bright.metrics.brightness > 0.8);
  assert.ok(dark.cues.includes('nocturno'));
  assert.ok(bright.cues.includes('luminoso'));
  assert.ok(dark.vector.brightness < bright.vector.brightness);
});

test('analyzePixelBuffer detects monochrome high-contrast texture', () => {
  const mono = analyzePixelBuffer(makeCheckerboardMono(32, 32), 32, 32, 1024, 1024, 'bn.png');
  assert.equal(mono.metrics.isMonochrome, true);
  assert.ok(mono.metrics.contrast > 0.7);
  assert.ok(mono.metrics.edgeDensity > 0.4);
  assert.ok(mono.cues.includes('monocromo'));
});

test('analyzePixelBuffer detects green nature foliage ratio', () => {
  const forest = analyzePixelBuffer(makeSolidBuffer(28, 28, 38, 88, 52), 28, 28, 1200, 900, 'bosque.jpg');
  assert.ok(forest.metrics.foliageRatio > 0.9);
  assert.ok(forest.cues.includes('naturaleza'));
});
