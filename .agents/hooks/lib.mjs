import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const projectRoot = process.cwd();

export async function readInput() {
  let raw = '';
  for await (const chunk of process.stdin) raw += chunk;
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function respond(payload = {}) {
  process.stdout.write(JSON.stringify(payload));
}

export function hasLocalBin(name) {
  const bin = join(projectRoot, 'node_modules', '.bin', name);
  return existsSync(bin) || existsSync(`${bin}.cmd`);
}

export function toPosix(path = '') {
  return path.replaceAll('\\', '/');
}
