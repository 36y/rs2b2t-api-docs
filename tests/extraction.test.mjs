import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseConfigFile, one, all, param, bool, readPack } from '../tools/extraction/lib/config.mjs';
import { parseMapFile } from '../tools/extraction/lib/maps.mjs';

function tempFile(name, content) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rs2b2t-test-'));
  const file = path.join(dir, name);
  fs.writeFileSync(file, content);
  return file;
}

test('config parser keeps sections, repeated keys and params', () => {
  const file = tempFile('sample.obj', `[bronze_axe]
name=Bronze axe
param=levelrequire,0
param=slashattack,4
model=a
model=b
stackable=yes
`);
  const records = parseConfigFile(file);
  assert.equal(records.length, 1);
  const record = records[0];
  assert.equal(record.name, 'bronze_axe');
  assert.equal(one(record, 'name'), 'Bronze axe');
  assert.deepEqual(all(record, 'model'), ['a', 'b']);
  assert.equal(param(record, 'slashattack'), '4');
  assert.equal(bool(one(record, 'stackable')), true);
});

test('config parser ignores comments and blank lines', () => {
  const file = tempFile('sample.loc', `// comment
[door]
name=Door

op1=Open
`);
  const records = parseConfigFile(file);
  assert.equal(records.length, 1);
  assert.equal(one(records[0], 'name'), 'Door');
  assert.equal(one(records[0], 'op1'), 'Open');
});

test('pack reader maps numeric IDs to identifiers', () => {
  const file = tempFile('obj.pack', '0=item_zero\n1=item_one\n\n');
  const pack = readPack(file);
  assert.equal(pack.get(0), 'item_zero');
  assert.equal(pack.get(1), 'item_one');
});

test('map parser converts local coordinates to absolute tiles', () => {
  const file = tempFile('m50_50.jm2', `==== MAP ====
0 0 0: h1
==== LOC ====
0 1 2: 1276 10 0
0 3 4: 1277
==== NPC ====
0 5 6: 59
==== OBJ ====
0 7 8: 882 2
`);
  const records = parseMapFile(file, path.dirname(file));
  const loc = records.find(r => r.kind === 'loc' && r.id === 1276);
  assert.deepEqual([loc.x, loc.z, loc.level], [3201, 3202, 0]);
  const npc = records.find(r => r.kind === 'npc');
  assert.deepEqual([npc.id, npc.x, npc.z], [59, 3205, 3206]);
  const obj = records.find(r => r.kind === 'obj');
  assert.deepEqual([obj.id, obj.count], [882, 2]);
});
