import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { DATA, PAPER_HEX } from '../src/data/curriculum.js';
import { VOICE_CATALOG } from '../src/data/voices.js';
import { PRAISE_POOLS } from '../src/data/extraCategories.js';
import { ART, buildColorSvg, buildSketchSvgDataUrl } from '../src/art/illustrations.js';
import { evaluateTraceQuality } from '../src/modes/traceMode.js';
import { pickBestVoice } from '../src/audio/soundEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

test('Every supported language defines 3 curated child-friendly voices (child, mother, father)', () => {
  for (const lang of ['ar', 'fr', 'de', 'en']) {
    const voices = VOICE_CATALOG[lang];
    assert.equal(voices.length, 3, `Expected 3 voices for ${lang}`);
    assert.deepEqual(voices.map((v) => v.id), ['child', 'mother', 'father']);
    for (const v of voices) {
      assert.ok(v.name && v.role, `Missing metadata on ${lang}:${v.id}`);
      assert.ok(v.azure && v.azure.voice, `Missing Azure voice on ${lang}:${v.id}`);
      assert.ok(v.google && v.google.name, `Missing Google TTS voice on ${lang}:${v.id}`);
      assert.ok(Array.isArray(v.browserPatterns) && v.browserPatterns.length > 0);
      assert.ok(Array.isArray(v.chime) && v.chime.length === 2, `Missing distinct chime on ${lang}:${v.id}`);
    }
  }
});

test('pickBestVoice assigns 3 genuinely distinct OS voices when multiple voices exist', () => {
  const mockArabicVoices = [
    { name: 'Majed', lang: 'ar-SA', voiceURI: 'ar-majed', localService: true },
    { name: 'Mariam', lang: 'ar-SA', voiceURI: 'ar-mariam', localService: true },
    { name: 'Laila', lang: 'ar-EG', voiceURI: 'ar-laila', localService: true }
  ];
  const vChild = pickBestVoice(mockArabicVoices, 'ar', 'child');
  const vMother = pickBestVoice(mockArabicVoices, 'ar', 'mother');
  const vFather = pickBestVoice(mockArabicVoices, 'ar', 'father');
  assert.equal(new Set([vChild.voiceURI, vMother.voiceURI, vFather.voiceURI]).size, 3);
});

test('Every language has varied non-repeating praise phrases for great, good, and retry', () => {
  for (const lang of ['ar', 'fr', 'de', 'en']) {
    assert.ok(PRAISE_POOLS[lang].great.length >= 6, `Expected >= 6 great phrases for ${lang}`);
    assert.ok(PRAISE_POOLS[lang].good.length >= 4, `Expected >= 4 good phrases for ${lang}`);
    assert.ok(PRAISE_POOLS[lang].retry.length >= 2, `Expected >= 2 retry phrases for ${lang}`);
    assert.equal(new Set(PRAISE_POOLS[lang].great).size, PRAISE_POOLS[lang].great.length);
  }
});

test('Complete alphabets exist for Arabic (28), French (26 A-Z), and German (29 A-Z + Ä, Ö, Ü)', () => {
  assert.equal(DATA.ar.letters.length, 28);
  assert.equal(DATA.fr.letters.length, 26);
  assert.equal(DATA.de.letters.length, 29);
  assert.equal(new Set(DATA.fr.letters.map((l) => l.glyph)).size, 26);
  assert.equal(new Set(DATA.de.letters.map((l) => l.glyph)).size, 29);
});

test('Trace quality evaluator classifies clean, imperfect, and messy attempts strictly', () => {
  // Clean first-try tracing (<= 12% outside) -> great
  assert.equal(evaluateTraceQuality(40, 0).quality, 'great');
  assert.equal(evaluateTraceQuality(40, 5).quality, 'great');

  // Minor slip-outs (13%–28% outside) -> good
  assert.equal(evaluateTraceQuality(35, 10).quality, 'good');
  assert.equal(evaluateTraceQuality(40, 14).quality, 'good');

  // Messy / too many outside strokes (> 28% outside) -> must retry
  assert.equal(evaluateTraceQuality(30, 18).quality, 'retry');
  assert.equal(evaluateTraceQuality(20, 25).quality, 'retry');
  assert.equal(evaluateTraceQuality(0, 10).quality, 'retry');
});

test('Arabic curriculum contains all 28 letters with stroke guides', () => {
  assert.equal(DATA.ar.letters.length, 28);
  const glyphs = new Set(DATA.ar.letters.map((l) => l.glyph));
  assert.equal(glyphs.size, 28);
  for (const letter of DATA.ar.letters) {
    assert.ok(letter.id && letter.glyph && letter.word && letter.speak, `Incomplete letter: ${JSON.stringify(letter)}`);
    assert.ok(Array.isArray(letter.stroke) && letter.stroke.length >= 2, `Missing stroke path for ${letter.glyph}`);
  }
});

test('Every curriculum item across all 4 languages and 8 sections has unique ID and valid SVG artwork', () => {
  const seenIds = new Set();
  const sections = ['letters', 'animals', 'objects', 'vegetables', 'fruits', 'transport', 'galaxy', 'words'];
  for (const [lang, cfg] of Object.entries(DATA)) {
    for (const section of sections) {
      const list = cfg[section];
      assert.ok(Array.isArray(list) && list.length > 0, `Empty section ${lang}.${section}`);
      for (const item of list) {
        assert.ok(item.id, `Missing id in ${lang}.${section}`);
        assert.ok(!seenIds.has(item.id), `Duplicate id: ${item.id}`);
        seenIds.add(item.id);
        assert.ok(ART[item.art], `Missing SVG artwork "${item.art}" for ${item.id}`);
      }
    }
  }
});

test('Word Builder entries have valid parts and distractors', () => {
  for (const [lang, cfg] of Object.entries(DATA)) {
    for (const entry of cfg.words) {
      assert.ok(Array.isArray(entry.parts) && entry.parts.length >= 2, `Invalid parts for ${lang}:${entry.word}`);
      assert.ok(Array.isArray(entry.distractors) && entry.distractors.length >= 1, `Missing distractors for ${lang}:${entry.word}`);
    }
  }
});

test('SVG color and uncolored sketch generators produce clean output for all items including new categories', () => {
  for (const letter of DATA.ar.letters) {
    const colorSvg = buildColorSvg(letter, true);
    assert.ok(colorSvg.includes('<svg') && colorSvg.includes(letter.glyph));
    const sketchUrl = buildSketchSvgDataUrl(letter, true, PAPER_HEX.warm);
    assert.ok(sketchUrl.startsWith('data:image/svg+xml;charset=utf-8,'));
  }
  for (const sec of ['animals', 'vegetables', 'fruits', 'transport', 'galaxy']) {
    for (const item of DATA.ar[sec]) {
      const colorSvg = buildColorSvg(item, false);
      assert.ok(colorSvg.includes('<svg'));
      const sketchUrl = buildSketchSvgDataUrl(item, false, PAPER_HEX.sage);
      assert.ok(sketchUrl.startsWith('data:image/svg+xml;charset=utf-8,'));
    }
  }
});

test('Standalone bundle builds cleanly and passes Node JS syntax check', () => {
  execFileSync('node', [path.join(rootDir, 'scripts/build-standalone.mjs')], { stdio: 'pipe' });
  const distFile = path.join(rootDir, 'dist/index.html');
  assert.ok(fs.existsSync(distFile), 'dist/index.html was not generated');
  const html = fs.readFileSync(distFile, 'utf8');
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match && match[1], 'Bundled script block not found');
  const tmpJs = path.join(rootDir, 'dist/.check.js');
  fs.writeFileSync(tmpJs, match[1], 'utf8');
  try {
    execFileSync('node', ['--check', tmpJs], { stdio: 'pipe' });
  } finally {
    fs.unlinkSync(tmpJs);
  }
});
