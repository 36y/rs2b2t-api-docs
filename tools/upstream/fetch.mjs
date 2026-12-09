#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const lock = JSON.parse(fs.readFileSync('sources.lock.json', 'utf8'));
const workspace = path.resolve('workspace');
fs.mkdirSync(workspace, { recursive: true });

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', shell: false });
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed with status ${result.status}`);
  }
}

function output(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' });
  if (result.status !== 0) return '';
  return result.stdout.trim();
}

for (const source of lock.sources) {
  if (source.id === 'lostcity-server') {
    // Still pin the launcher for the sources manifest.
  }
  const target = path.join(workspace, source.id);
  if (!fs.existsSync(path.join(target, '.git'))) {
    console.log(`cloning ${source.url} (${source.branch}) -> ${source.id}`);
    run('git', ['clone', '--branch', source.branch, '--depth', '1', source.url, target]);
  } else {
    console.log(`fetching ${source.id}`);
    run('git', ['fetch', '--depth', '1', 'origin', source.branch], target);
  }

  const current = output('git', ['rev-parse', 'HEAD'], target);
  if (current !== source.commit) {
    console.log(`checking out ${source.id}@${source.commit}`);
    const fetched = spawnSync('git', ['fetch', '--depth', '1', 'origin', source.commit], { cwd: target, stdio: 'inherit' });
    if (fetched.status !== 0) {
      console.log(`${source.id}: direct commit fetch failed; unshallowing repository`);
      run('git', ['fetch', '--unshallow'], target);
    }
    run('git', ['checkout', '--detach', source.commit], target);
  }

  const verified = output('git', ['rev-parse', 'HEAD'], target);
  if (verified !== source.commit) {
    throw new Error(`${source.id}: HEAD ${verified} does not match locked ${source.commit}`);
  }
  console.log(`${source.id}: ${verified}`);
}

console.log('upstream sources are pinned and verified');
