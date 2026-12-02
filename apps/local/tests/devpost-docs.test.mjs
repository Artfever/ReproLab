// Acceptance check for task 13.3 (spec 03-local-product, Requirement 22.3 to 22.5):
// the Devpost checklist has every required row, references only files that exist,
// and does not mark the video as DONE.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..', '..');
const text = fs.readFileSync(path.join(root, 'docs', 'devpost-checklist.md'), 'utf8').replace(/\r\n/g, '\n');
const rows = text.split('\n').filter((l) => /^\|/.test(l)).map((l) => l.split('|').map((c) => c.trim()).slice(1, -1));
const rowFor = (re) => rows.find((c) => re.test(c[0]));

test('required rows are present', () => {
  for (const re of [/GitHub repository/i, /YouTube/i, /^Category/i, /Kiro usage/i, /Setup instructions/i, /Hosting/i, /legal name/i, /tarball/i]) {
    assert.ok(rowFor(re), String(re));
  }
  assert.match(text, /Resurrection/);
  assert.match(text, /^## No hosting or deployment/m);
  assert.match(text, /^## Repository availability/m);
  assert.match(text, /^## Known limitations and open items/m);
});

// Amended 2026-12-03: the video was uploaded, so the YouTube row is DONE and must carry the real link
// and the upload date. Before that it had to say MISSING.
test('the YouTube row is DONE with a YouTube link and the upload date', () => {
  const row = rowFor(/YouTube/i);
  assert.match(row[1], /^DONE/);
  assert.match(row[2], /https:\/\/youtu\.be\/[A-Za-z0-9_-]{11}/);
  assert.match(row[2], /uploaded \d{4}-\d\d-\d\d/);
});

test('every backticked repository path exists', () => {
  const spans = [...text.matchAll(/`([^`\n]+)`/g)].map((m) => m[1]);
  const paths = spans.filter((s) => /^(\.kiro|docs|apps|scripts|examples|infra|services)\//.test(s) || /^(README\.md|LICENSE)$/.test(s));
  assert.ok(paths.length > 20, 'expected many paths');
  for (const p of paths) {
    assert.ok(fs.existsSync(path.join(root, p.replace(/\/$/, ''))), p);
  }
});
