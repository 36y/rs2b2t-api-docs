#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.ts')) files.push(full);
  }
}
walk('examples');
files.sort();

const outRoot = path.resolve('examples/dist');
fs.mkdirSync(outRoot, { recursive: true });

const failures = [];
for (const file of files) {
  const relative = path.relative('examples', file).replace(/\.ts$/, '.js');
  const outfile = path.join(outRoot, relative);
  fs.mkdirSync(path.dirname(outfile), { recursive: true });
  const result = spawnSync('bun', [
    'build', file,
    '--outfile', outfile,
    '--format', 'esm',
    '--target', 'browser',
    '--external', '@rs2b0t/api'
  ], { stdio: 'pipe', encoding: 'utf8' });
  if (result.status !== 0) {
    failures.push({ file, error: (result.stderr || result.stdout || '').trim() });
    console.error(`FAIL ${relative}: ${(result.stderr || result.stdout || '').trim()}`);
  } else {
    console.log(`ok ${relative}`);
  }
}

if (failures.length) {
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}
console.log(`built ${files.length} examples into examples/dist`);
