#!/usr/bin/env node
// Validates .agents/skills (the shared skills dir read by Cursor, Codex and `npx skills`).
// `--mirror` copies them to .cursor/skills for older Cursor builds that do not read .agents/skills.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, '.agents', 'skills');
const mirrorTarget = join(root, '.cursor', 'skills');
const MANIFEST = '.synced-from-agents.json';

function listSkills(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(dir, d.name, 'SKILL.md')))
    .map((d) => d.name)
    .sort();
}

export function validateSkills() {
  const problems = [];
  for (const name of listSkills(source)) {
    const text = readFileSync(join(source, name, 'SKILL.md'), 'utf8');
    const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
    if (!frontmatter) {
      problems.push(`${name}: missing YAML frontmatter`);
      continue;
    }
    const declared = frontmatter.match(/^name:\s*["']?([^"'\r\n]+)/m)?.[1]?.trim();
    if (declared !== name) problems.push(`${name}: frontmatter name "${declared}" must match folder name`);
    if (!/^[a-z0-9-]{1,64}$/.test(name)) problems.push(`${name}: name must be lowercase letters, digits, hyphens (max 64)`);
    if (!/^description:\s*\S/m.test(frontmatter)) problems.push(`${name}: missing description`);
  }
  return problems;
}

export function mirrorSkills() {
  const skills = listSkills(source);
  mkdirSync(mirrorTarget, { recursive: true });
  const manifestPath = join(mirrorTarget, MANIFEST);
  const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')).skills ?? [] : [];

  // Only remove skills this script mirrored earlier; skills added directly to .cursor/skills are kept.
  for (const name of previous.filter((n) => !skills.includes(n))) {
    rmSync(join(mirrorTarget, name), { recursive: true, force: true });
  }
  for (const name of skills) {
    rmSync(join(mirrorTarget, name), { recursive: true, force: true });
    cpSync(join(source, name), join(mirrorTarget, name), { recursive: true });
  }
  writeFileSync(manifestPath, `${JSON.stringify({ source: '.agents/skills', skills }, null, 2)}\n`);
  return skills;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const problems = validateSkills();
  if (problems.length) {
    console.error(`Skill validation failed:\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
  console.log(`OK: ${listSkills(source).length} skills in .agents/skills`);
  if (process.argv.includes('--mirror')) {
    console.log(`Mirrored ${mirrorSkills().length} skills -> .cursor/skills`);
  }
}
