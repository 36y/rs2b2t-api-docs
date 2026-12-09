import fs from 'node:fs';
import path from 'node:path';

export function readText(file) {
  return fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
}

export function walk(dir, predicate = () => true) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out;
}

export function rel(root, file) {
  return path.relative(root, file).split(path.sep).join('/');
}

export function parseConfigFile(file, root) {
  const text = readText(file);
  const records = [];
  let current = null;
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line || line.startsWith('//')) continue;
    const section = /^\[([^\]]+)\]$/.exec(line);
    if (section) {
      current = {
        name: section[1],
        file: root ? rel(root, file) : file,
        line: i + 1,
        props: new Map(),
        params: []
      };
      records.push(current);
      continue;
    }
    if (!current) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const value = line.slice(eq + 1).trim();
    if (key === 'param') {
      const comma = value.indexOf(',');
      current.params.push(comma === -1 ? [value, ''] : [value.slice(0, comma), value.slice(comma + 1)]);
      continue;
    }
    if (!current.props.has(key)) current.props.set(key, []);
    current.props.get(key).push(value);
  }
  return records;
}

export function one(record, key, fallback = undefined) {
  const values = record.props.get(key);
  return values && values.length ? values[0] : fallback;
}

export function all(record, key) {
  return record.props.get(key) ?? [];
}

export function param(record, key) {
  const found = record.params.find(([k]) => k === key);
  return found ? found[1] : undefined;
}

export function params(record, key) {
  return record.params.filter(([k]) => k === key).map(([, v]) => v);
}

export function bool(value) {
  return value === 'yes' || value === 'true' || value === '1';
}

export function num(value) {
  if (value === undefined || value === null || value === '') return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

export function readPack(file) {
  const map = new Map();
  const text = readText(file);
  for (const line of text.split(/\r?\n/)) {
    const m = /^(\d+)=(.+)$/.exec(line.trim());
    if (m) map.set(Number(m[1]), m[2]);
  }
  return map;
}

export function readQuestJournalName(text) {
  const m = /~quest_journal\(\s*"([^"]+)"/.exec(text);
  return m ? m[1] : null;
}
