#!/usr/bin/env node
// Cursor desktop only renders canvases stored in ~/.cursor/projects/<workspace-slug>/canvases/ (outside the repo).
// The repo keeps the source of truth in docs/artifacts/*.canvas.tsx; this script copies them there.
// Override the target with CURSOR_CANVAS_DIR if Cursor uses a different slug on your machine.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = join(root, 'docs', 'artifacts');

export function cursorWorkspaceSlug(path) {
  const slug = path.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return /^[A-Za-z]-/.test(slug) ? slug[0].toLowerCase() + slug.slice(1) : slug;
}

const target = process.env.CURSOR_CANVAS_DIR ?? join(homedir(), '.cursor', 'projects', cursorWorkspaceSlug(root), 'canvases');
const only = process.argv.slice(2);
const files = existsSync(source)
  ? readdirSync(source).filter((f) => f.endsWith('.canvas.tsx') && (!only.length || only.some((o) => f.startsWith(o))))
  : [];

if (!files.length) {
  console.log('No docs/artifacts/*.canvas.tsx to publish.');
  process.exit(0);
}

mkdirSync(target, { recursive: true });
for (const file of files) {
  copyFileSync(join(source, file), join(target, file));
  console.log(`Published ${file} -> ${join(target, file)}`);
}
