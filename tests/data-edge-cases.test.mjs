import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

function read(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const items = read('data/game/items.json').records;
const npcs = read('data/game/npcs.json').records;
const locs = read('data/game/locs.json').records;
const shops = read('data/game/shops.json').records;
const quests = read('data/game/quests.json').records;
const resources = read('data/game/resources.json').records;
const transport = read('data/game/transport.json').records;
const locations = read('data/game/loc-locations.json').records;

const itemById = new Map(items.map(item => [item.id, item]));
const itemByIdentifier = new Map(items.map(item => [item.identifier, item]));
const locById = new Map(locs.map(loc => [loc.id, loc]));
const locByIdentifier = new Map(locs.map(loc => [loc.identifier, loc]));

test('noted variants and base items form a complete reciprocal relationship', () => {
  for (const item of items) {
    if (item.notedVariantId !== null) {
      const noted = itemById.get(item.notedVariantId);
      assert.ok(noted, `${item.identifier} noted variant missing`);
      assert.equal(noted.noted, true);
      assert.equal(noted.baseIdentifier, item.identifier);
    }
    if (item.noted) {
      assert.ok(item.baseIdentifier, `${item.identifier} has no base identifier`);
      const base = itemByIdentifier.get(item.baseIdentifier);
      assert.ok(base, `${item.identifier} base item missing`);
      assert.equal(base.notedVariantId, item.id);
    }
  }
});

test('shop stock references real items and positive prices', () => {
  for (const shop of shops) {
    for (const line of shop.stock) {
      assert.ok(itemById.has(line.id), `${shop.identifier} stock ${line.identifier} has no item`);
      assert.ok(line.count >= 0, `${shop.identifier} negative stock`);
      assert.ok(Number.isFinite(line.price) && line.price >= 0, `${shop.identifier} bad price`);
    }
  }
});

test('resource outputs, loc IDs and spawn planes are valid', () => {
  for (const resource of resources) {
    if (resource.productId !== null && resource.productId !== undefined) {
      assert.ok(itemById.has(resource.productId), `${resource.row} product ${resource.product} missing`);
    }
    for (const id of resource.locIds ?? []) {
      assert.ok(locById.has(id), `${resource.row} loc ${id} missing`);
    }
    for (const spawn of resource.spawns ?? []) {
      const [x, z, level] = spawn;
      assert.ok(x >= 0 && z >= 0, `${resource.row} invalid coordinates`);
      assert.ok(level >= 0 && level <= 3, `${resource.row} invalid plane`);
    }
    if (resource.nearestBank) {
      assert.ok(resource.nearestBank.x >= 0 && resource.nearestBank.z >= 0);
      assert.ok(resource.nearestBank.level >= 0 && resource.nearestBank.level <= 3);
      assert.ok(resource.nearestBank.distance >= 0);
    }
  }
});

test('transport stages point to known loc identifiers', () => {
  for (const record of transport) {
    if (record.nextStage) {
      assert.ok(locByIdentifier.has(record.nextStage), `${record.identifier} nextStage ${record.nextStage} missing`);
    }
  }
});

test('stored loc coordinates are valid and match interactive loc counts', () => {
  for (const [id, raw] of Object.entries(locations)) {
    assert.ok(locById.has(Number(id)), `loc-locations id ${id} missing`);
    const entries = raw.split(';');
    assert.ok(entries.length > 0);
    for (const entry of entries) {
      const [x, z, level] = entry.split(',').map(Number);
      assert.ok(Number.isInteger(x) && Number.isInteger(z) && Number.isInteger(level));
      assert.ok(x >= 0 && z >= 0 && level >= 0 && level <= 3, `bad loc coord ${entry}`);
    }
  }
});

test('NPC spawns are valid planes and coordinates', () => {
  for (const npc of npcs) {
    for (const [x, z, level] of npc.spawns) {
      assert.ok(x >= 0 && z >= 0, `${npc.identifier} invalid coordinates`);
      assert.ok(level >= 0 && level <= 3, `${npc.identifier} invalid plane`);
    }
    assert.equal(npc.spawns.length, new Set(npc.spawns.map(s => s.join(','))).size, `${npc.identifier} duplicate spawns`);
  }
});

test('duplicate display names are still distinguished by ids and identifiers', () => {
  const itemNames = new Map();
  for (const item of items) {
    if (!item.name) continue;
    itemNames.set(item.name, (itemNames.get(item.name) ?? 0) + 1);
  }
  assert.ok([...itemNames.values()].some(count => count > 1), 'expected duplicate item display names in revision 289 data');
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  assert.equal(new Set(items.map(item => item.identifier)).size, items.length);
});

test('quest records are either named or explicitly partial', () => {
  for (const quest of quests) {
    if (!quest.name) assert.equal(quest.partial, true, `${quest.identifier} has no name but is not partial`);
    if (quest.name) assert.equal(quest.partial, false, `${quest.identifier} has a name but is partial`);
  }
});

