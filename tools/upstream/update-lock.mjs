#!/usr/bin/env node
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const lock = JSON.parse(fs.readFileSync('sources.lock.json', 'utf8'));
let changed = 0;

for (const source of lock.sources) {
  const result = spawnSync('git', ['ls-remote', source.url, `refs/heads/${source.branch}`], { encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(`${source.id}: could not query remote: ${(result.stderr || '').trim()}`);
    continue;
  }
  const remote = (result.stdout.trim().split(/\s+/)[0] ?? '').trim();
  if (remote && remote !== source.commit) {
    console.log(`${source.id}: ${source.commit} -> ${remote}`);
    source.commit = remote;
    source.verifiedAt = new Date().toISOString().slice(0, 10);
    changed++;
  }
}

if (changed > 0) {
  lock.generatedAt = new Date().toISOString().slice(0, 10);
  fs.writeFileSync('sources.lock.json', JSON.stringify(lock, null, 2) + '\n');
}
console.log(changed ? `updated ${changed} source(s)` : 'no upstream changes');
