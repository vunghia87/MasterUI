#!/usr/bin/env node
import { execSync } from 'node:child_process';
import { evaluateCommand } from './guard-rules.mjs';
import { readInput, respond } from './lib.mjs';

function currentBranch() {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

const input = await readInput();
respond(evaluateCommand(input.command ?? '', { currentBranch: currentBranch() }));
