#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { relative } from 'node:path';
import { hasLocalBin, projectRoot, readInput, respond, toPosix } from './lib.mjs';

const PRETTIER_EXT = /\.(tsx?|jsx?|mjs|cjs|json|css|md|mdc|html|ya?ml)$/i;

const input = await readInput();
const filePath = String(input.file_path ?? '');
const rel = toPosix(relative(projectRoot, filePath));

if (filePath && PRETTIER_EXT.test(filePath) && hasLocalBin('prettier') && !rel.startsWith('.agents/skills/')) {
  try {
    execFileSync('npx', ['--no-install', 'prettier', '--write', '--log-level', 'silent', filePath], {
      cwd: projectRoot,
      stdio: 'ignore',
      shell: process.platform === 'win32',
    });
  } catch {
    // Formatting is best-effort; never block the agent on it.
  }
}

respond({});
