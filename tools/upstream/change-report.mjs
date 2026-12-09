#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const lock = JSON.parse(fs.readFileSync('sources.lock.json', 'utf8'));

function lsRemote(source) {
  const ref = `refs/heads/${source.branch}`;
  const result = spawnSync('git', ['ls-remote', source.url, ref], { encoding: 'utf8' });
  if (result.status !== 0) {
    return { error: (result.stderr || '').trim() || `git ls-remote exited ${result.status}` };
  }
  const line = result.stdout.trim().split(/\r?\n/)[0] ?? '';
  const commit = line.split(/\s+/)[0] ?? '';
  return { commit };
}

const rows = [];
for (const source of lock.sources) {
  const remote = lsRemote(source);
  const changed = remote.commit && remote.commit !== source.commit;
  rows.push({
    id: source.id,
    url: source.url,
    branch: source.branch,
    pinned: source.commit,
    remote: remote.commit ?? 'unknown',
    changed: !!changed,
    compare: remote.commit ? `${source.url}/compare/${source.commit}...${remote.commit}` : null,
    error: remote.error ?? null
  });
}

const report = [];
report.push('# Upstream change report');
report.push('');
report.push(`Generated: ${new Date().toISOString()}`);
report.push('');
report.push('This report compares `sources.lock.json` with the current remote branch heads. It does not change documentation and does not merge anything.');
report.push('');
report.push('| Source | Branch | Pinned | Remote | Status |');
report.push('| --- | --- | --- | --- | --- |');
for (const row of rows) {
  const status = row.error ? `error: ${row.error}` : row.changed ? 'changed' : 'current';
  report.push(`| ${row.id} | \`${row.branch}\` | \`${row.pinned.slice(0, 12)}\` | \`${row.remote.slice(0, 12)}\` | ${status} |`);
}
report.push('');
for (const row of rows) {
  if (row.compare) report.push(`- ${row.id}: [compare pinned to remote](${row.compare})`);
}
report.push('');
report.push('## Review checklist');
report.push('');
report.push('1. Inspect the upstream diff.');
report.push('2. Update the lock only after verifying licences and revision compatibility.');
report.push('3. Run `npm run regenerate`.');
report.push('4. Review API drift, game data counts, examples and manual pages.');
report.push('5. Open a reviewable pull request.');

fs.mkdirSync('research', { recursive: true });
fs.writeFileSync(path.join('research', 'upstream-change-report.md'), report.join('\n') + '\n');
fs.writeFileSync(path.join('research', 'upstream-change-report.json'), JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2) + '\n');

const changed = rows.filter(r => r.changed || r.error);
console.log(changed.length ? `upstream changes detected: ${changed.map(r => r.id).join(', ')}` : 'upstream sources are current');
