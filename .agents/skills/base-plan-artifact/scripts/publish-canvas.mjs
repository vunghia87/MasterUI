#!/usr/bin/env node
// Cursor desktop only renders canvases stored in ~/.cursor/projects/<workspace-slug>/canvases/ (outside the repo).
// The repo keeps the source of truth in <artifact-dir>/*.canvas.tsx; this script copies them there.
// Run from the repo root. Override the target with CURSOR_CANVAS_DIR if Cursor uses a different slug.
import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function cursorWorkspaceSlug(path) {
  const slug = path.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return /^[A-Za-z]-/.test(slug) ? slug[0].toLowerCase() + slug.slice(1) : slug;
}

function repoRoot() {
  try {
    return resolve(execSync('git rev-parse --show-toplevel', { encoding: 'utf8' }).trim());
  } catch {
    return process.cwd();
  }
}

function main() {
  const root = repoRoot();
  const args = process.argv.slice(2);
  const dirFlag = args.indexOf('--dir');
  const source = join(root, dirFlag >= 0 ? args[dirFlag + 1] : 'docs/artifacts');
  const only = args.filter((_, i) => i !== dirFlag && i !== dirFlag + 1);

  const target =
    process.env.CURSOR_CANVAS_DIR ?? join(homedir(), '.cursor', 'projects', cursorWorkspaceSlug(root), 'canvases');
  const files = existsSync(source)
    ? readdirSync(source).filter((f) => f.endsWith('.canvas.tsx') && (!only.length || only.some((o) => f.startsWith(o))))
    : [];

  if (!files.length) {
    console.log(`No *.canvas.tsx in ${source} to publish.`);
    return;
  }

  mkdirSync(target, { recursive: true });
  for (const file of files) {
    copyFileSync(join(source, file), join(target, file));
    console.log(`Published ${file} -> ${join(target, file)}`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
