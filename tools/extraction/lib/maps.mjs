import fs from 'node:fs';
import path from 'node:path';
import { rel } from './config.mjs';

export function parseMapFile(file, root) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);
  const base = path.basename(file, '.jm2');
  const m = /^m(\d+)_(\d+)$/.exec(base);
  if (!m) return [];
  const regionX = Number(m[1]);
  const regionZ = Number(m[2]);
  const out = [];
  let section = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('====')) {
      if (line.includes('LOC')) section = 'loc';
      else if (line.includes('NPC')) section = 'npc';
      else if (line.includes('OBJ')) section = 'obj';
      else section = null;
      continue;
    }
    if (!section || !line) continue;
    const head = /^(\d) (\d+) (\d+):\s*(.*)$/.exec(line);
    if (!head) continue;
    const level = Number(head[1]);
    const x = regionX * 64 + Number(head[2]);
    const z = regionZ * 64 + Number(head[3]);
    const data = head[4].trim();
    const parts = data.split(/\s+/).map(Number);
    if (!parts.length || parts.some(n => !Number.isFinite(n))) continue;
    const source = { file: rel(root, file), line: i + 1 };
    if (section === 'npc') {
      out.push({ kind: 'npc', id: parts[0], level, x, z, source });
    } else if (section === 'obj') {
      out.push({ kind: 'obj', id: parts[0], count: parts[1] ?? 1, level, x, z, source });
    } else if (section === 'loc') {
      if (parts.length === 2) {
        out.push({ kind: 'loc', id: parts[0], shape: parts[1], angle: 0, level, x, z, source });
      } else if (parts.length % 3 === 0) {
        for (let p = 0; p < parts.length; p += 3) {
          out.push({ kind: 'loc', id: parts[p], shape: parts[p + 1], angle: parts[p + 2], level, x, z, source });
        }
      } else {
        out.push({ kind: 'loc', id: parts[0], shape: parts[1] ?? 10, angle: parts[2] ?? 0, level, x, z, source });
      }
    }
  }
  return out;
}
