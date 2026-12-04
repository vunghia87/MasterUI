#!/usr/bin/env node
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { projectRoot, readInput, respond } from './lib.mjs';

const input = await readInput();
const pkgPath = join(projectRoot, 'package.json');

if (input.status !== 'completed' || !existsSync(pkgPath) || !existsSync(join(projectRoot, 'node_modules'))) {
  respond({});
  process.exit(0);
}

let changed = '';
try {
  changed = execSync('git status --porcelain', { cwd: projectRoot, encoding: 'utf8' });
} catch {
  // Not a git checkout; still run the checks.
  changed = 'unknown';
}
if (!/\.(tsx?|jsx?)$/m.test(changed) && changed !== 'unknown') {
  respond({});
  process.exit(0);
}

const scripts = JSON.parse(readFileSync(pkgPath, 'utf8')).scripts ?? {};
const failures = [];

for (const script of ['typecheck', 'lint']) {
  if (!scripts[script]) continue;
  try {
    execSync(`npm run --silent ${script}`, { cwd: projectRoot, stdio: 'pipe', encoding: 'utf8' });
  } catch (error) {
    const output = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim().split('\n').slice(-40).join('\n');
    failures.push(`### npm run ${script}\n${output}`);
  }
}

respond(
  failures.length
    ? { followup_message: `Kiểm tra tự động thất bại. Hãy sửa các lỗi sau rồi chạy lại:\n\n${failures.join('\n\n')}` }
    : {},
);
