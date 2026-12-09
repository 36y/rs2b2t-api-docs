import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

function read(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

test('generated revision 289 data keeps known relationships', () => {
  const items = read('data/game/items.json').records;
  const axe = items.find(item => item.identifier === 'bronze_axe');
  assert.ok(axe, 'bronze axe exists');
  assert.equal(axe.id, 1351);
  assert.equal(axe.noted, false);
  assert.equal(axe.notedVariantId, 1352);

  const noted = items.find(item => item.id === 1352);
  assert.ok(noted, 'noted bronze axe exists');
  assert.equal(noted.noted, true);
  assert.equal(noted.baseIdentifier, 'bronze_axe');
  assert.equal(noted.nameKind, 'derived');

  const shops = read('data/game/shops.json').records;
  const zeke = shops.find(shop => shop.identifier === 'scimitarshop');
  assert.ok(zeke, 'Zeke shop exists');
  assert.equal(zeke.keepers[0].identifier, 'zeke');
  assert.equal(zeke.stock[0].identifier, 'bronze_scimitar');
  assert.equal(zeke.stock[0].price, 100);

  const quests = read('data/game/quests.json').records;
  const cook = quests.find(quest => quest.name === "The Cooks' Quest");
  assert.ok(cook, 'Cook quest exists');
  assert.ok(cook.startHint.includes('Cook'), 'Cook start hint extracted');
});

test('representative resource and coordinate records match revision 289 source values', () => {
  const resources = read('data/game/resources.json').records;
  const coal = resources.find(row => row.skill === 'mining' && row.row === 'coal_rock_table');
  assert.ok(coal, 'coal table exists');
  assert.equal(coal.level, 30);
  assert.equal(coal.experience, 50);
  assert.equal(coal.experienceInternal, 500);
  assert.equal(coal.product, 'coal');
  assert.equal(coal.respawnTicks, 100);

  const oak = resources.find(row => row.skill === 'woodcutting' && row.row === 'oak_tree_table');
  assert.ok(oak, 'oak table exists');
  assert.equal(oak.level, 15);
  assert.equal(oak.experience, 37.5);
  assert.equal(oak.experienceInternal, 375);
  assert.equal(oak.product, 'oak_logs');
  assert.equal(oak.respawnTicks, 30);

  const zeke = read('data/game/npcs.json').records.find(npc => npc.identifier === 'zeke');
  assert.ok(zeke.spawns.some(([x, z, level]) => x === 3288 && z === 3190 && level === 0), 'Zeke map tile is absolute');
});
test('informational datasets carry provenance and revision metadata', () => {
  for (const name of ['items', 'npcs', 'locs', 'shops', 'quests', 'resources', 'transport', 'ground-items']) {
    const data = read(`data/game/${name}.json`);
    assert.equal(data.meta.revision, 289);
    assert.equal(data.meta.source.branch, '289');
    assert.ok(data.meta.source.commit.match(/^[0-9a-f]{40}$/));
    assert.ok(data.records.every(record => record.source), `${name} records have provenance`);
  }
});


