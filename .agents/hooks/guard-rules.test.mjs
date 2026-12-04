import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateCommand } from './guard-rules.mjs';

const cases = [
  ['git push origin main', 'feat/x', 'deny'],
  ['git push', 'main', 'deny'],
  ['git push origin', 'main', 'deny'],
  ['git push origin HEAD:main', 'feat/x', 'deny'],
  ['git push -u origin feat/x', 'feat/x', 'allow'],
  ['git push', 'feat/x', 'allow'],
  ['git push --force origin feat/x', 'feat/x', 'ask'],
  ['git push --force-with-lease origin feat/x', 'feat/x', 'allow'],
  ['git reset --hard HEAD~1', 'feat/x', 'ask'],
  ['rm -rf dist', 'feat/x', 'ask'],
  ['Remove-Item dist -Recurse -Force', 'feat/x', 'ask'],
  ['npm run dev', 'main', 'allow'],
  ['git commit -m "feat: main layout"', 'feat/x', 'allow'],
];

for (const [command, branch, expected] of cases) {
  test(`${expected}: ${command} (on ${branch})`, () => {
    assert.equal(evaluateCommand(command, { currentBranch: branch }).permission, expected);
  });
}
