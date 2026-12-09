#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const exts = new Set(['.json', '.md', '.mts', '.ts', '.mjs', '.txt', '.vue', '.css', '.yml', '.yaml']);
const skip = new Set(['node_modules', '.git', 'workspace', 'dist', 'cache']);
let stripped = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!exts.has(path.extname(entry.name))) continue;
    const bytes = fs.readFileSync(full);
    if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
      fs.writeFileSync(full, bytes.subarray(3));
      stripped++;
    }
  }
}

walk(process.cwd());
console.log(`stripped BOM from ${stripped} files`);
