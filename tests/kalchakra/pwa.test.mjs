import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'Kalchakra');
const read = (name) => readFile(path.join(root, name), 'utf8');

test('standalone manifest and app-relative launch scope are preserved', async () => {
  const html = await read('index.html');
  const manifest = JSON.parse(await read('manifest.json'));
  assert.match(html, /rel=["']manifest["']\s+href=["']\.\/manifest\.json["']/i);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './index.html');
  assert.equal(manifest.scope, './');
  assert.ok(manifest.icons.some(icon => icon.sizes === '192x192'));
  assert.ok(manifest.icons.some(icon => icon.sizes === '512x512'));
});

test('service worker is registered from an app-relative path', async () => {
  const html = await read('index.html');
  assert.match(html, /navigator\.serviceWorker\.register\s*\(\s*['"]\.\/sw\.js['"]/);
});

test('service worker precaches the app shell and icons', async () => {
  const sw = await read('sw.js');
  for (const asset of ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png']) {
    assert.ok(sw.includes(asset), 'missing precache entry: ' + asset);
  }
  assert.match(sw, /self\.addEventListener\(['"]fetch['"]/);
});

test('install prompt and installed-app handling remain present', async () => {
  const html = await read('index.html');
  assert.match(html, /beforeinstallprompt/);
  assert.match(html, /appinstalled/);
  assert.match(html, /display-mode:\s*standalone/);
  assert.match(html, /id=["']installBtn["']/);
});
