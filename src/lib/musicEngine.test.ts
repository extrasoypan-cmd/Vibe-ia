import test from 'node:test';
import assert from 'node:assert/strict';
import { SONG_CATALOG } from '../data/songCatalog';
import { MUSIC_GENRES } from '../types/vibe';
import { buildOfficialPlatformLinks, getTargetVector, recommendSongs } from './musicEngine';
import { analyzePixelBuffer } from './visualAnalyzer';

function makePhotoProfile(r: number, g: number, b: number, name: string) {
  const buf = new Uint8ClampedArray(24 * 24 * 4);
  for (let i = 0; i < 24 * 24; i++) {
    buf[i * 4] = r;
    buf[i * 4 + 1] = g;
    buf[i * 4 + 2] = b;
    buf[i * 4 + 3] = 255;
  }
  return analyzePixelBuffer(buf, 24, 24, 1200, 900, name);
}

test('catalog covers all 10 required genres with unique IDs and valid vectors', () => {
  assert.equal(MUSIC_GENRES.length, 10);
  const ids = new Set<string>();
  const genreCounts = new Map<string, number>();

  for (const song of SONG_CATALOG) {
    assert.ok(!ids.has(song.id), `Duplicate song id: ${song.id}`);
    ids.add(song.id);
    genreCounts.set(song.genre, (genreCounts.get(song.genre) ?? 0) + 1);
    assert.ok(song.bpm >= 40 && song.bpm <= 220, `Invalid BPM on ${song.title}: ${song.bpm}`);
    for (const [k, v] of Object.entries(song.vector)) {
      assert.ok(v >= 0 && v <= 1, `Out of bounds vector ${k}=${v} on ${song.title}`);
    }
  }

  for (const genre of MUSIC_GENRES) {
    const count = genreCounts.get(genre) ?? 0;
    assert.ok(count >= 10, `Expected >= 10 songs for genre ${genre}, got ${count}`);
  }
});

test('MATCH and CONTRASTE return genuinely distinct top recommendations', () => {
  const darkBlueNight = makePhotoProfile(12, 22, 58, 'noche_azul.jpg');
  const matchList = recommendSongs(darkBlueNight, { mode: 'MATCH', genre: 'Todos', limit: 5 });
  const contrastList = recommendSongs(darkBlueNight, { mode: 'CONTRASTE', genre: 'Todos', limit: 5 });

  assert.equal(matchList.length, 5);
  assert.equal(contrastList.length, 5);
  assert.notEqual(matchList[0].song.id, contrastList[0].song.id);
  assert.ok(matchList[0].affinity >= matchList[4].affinity);
  assert.ok(contrastList[0].affinity >= contrastList[4].affinity);

  const inverted = getTargetVector(darkBlueNight.vector, 'CONTRASTE');
  assert.ok(Math.abs(inverted.energy - (1 - darkBlueNight.vector.energy)) < 1e-6);
});

test('genre filter strictly returns songs from the selected genre', () => {
  const warmSunset = makePhotoProfile(238, 148, 72, 'atardecer.jpg');
  for (const genre of MUSIC_GENRES) {
    const recs = recommendSongs(warmSunset, { mode: 'MATCH', genre, limit: 10 });
    assert.ok(recs.length > 0, `Expected recommendations for ${genre}`);
    for (const r of recs) {
      assert.equal(r.song.genre, genre);
      assert.ok(r.affinity >= 0 && r.affinity <= 100);
      assert.ok(r.rationale.length > 12);
    }
  }
});

test('buildOfficialPlatformLinks generates properly encoded HTTPS official search links', () => {
  const links = buildOfficialPlatformLinks('Café Tacvba', 'Ojos Así');
  assert.ok(links.spotify.startsWith('https://open.spotify.com/search/'));
  assert.ok(links.youtubeMusic.startsWith('https://music.youtube.com/search?q='));
  assert.ok(links.appleMusic.startsWith('https://music.apple.com/search?term='));
  assert.ok(links.youtube.startsWith('https://www.youtube.com/results?search_query='));
  assert.ok(links.spotify.includes('Caf%C3%A9%20Tacvba'));
});
