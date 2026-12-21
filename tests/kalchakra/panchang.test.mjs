import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'Kalchakra');
const html = await readFile(path.join(root, 'index.html'), 'utf8');

test('Tithi uses Sun-Moon elongation in 12-degree sectors', () => {
  assert.match(html, /const\s+elongation\s*=\s*mod360\s*\(\s*moonTrop\s*-\s*sunTrop\s*\)/);
  assert.match(html, /const\s+tithiFloat\s*=\s*elongation\s*\/\s*12/);
  assert.match(html, /const\s+tithiNum\s*=\s*Math\.floor\s*\(\s*tithiFloat\s*\)/);
});

test('Tithi transition search uses the same 12-degree sector definition', () => {
  assert.match(html, /getTropicalBodyLon\(['"]Moon['"][\s\S]{0,250}?getTropicalBodyLon\(['"]Sun['"][\s\S]{0,200}?\/\s*12/);
});

test('Purnima, Amavasya and Ekadashi indices remain consistent', () => {
  assert.match(html, /astro\.tithiNum\s*===\s*14/);
  assert.match(html, /astro\.tithiNum\s*===\s*29/);
  assert.match(html, /astro\.tithiNum\s*===\s*10\s*\|\|\s*astro\.tithiNum\s*===\s*25/);
});

test('Karana uses six-degree elongation sectors', () => {
  assert.match(html, /Math\.floor\s*\(\s*elongation\s*\/\s*6\s*\)/);
});
