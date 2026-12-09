#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { readText, walk, rel, parseConfigFile, one, all, param, params, bool, num, readPack, readQuestJournalName } from './lib/config.mjs';

const root = path.resolve(process.argv[2] ?? 'workspace/lostcity-content');
const outDir = path.resolve(process.argv[3] ?? 'data/game');
const lock = JSON.parse(fs.readFileSync('sources.lock.json', 'utf8'));
const source = lock.sources.find(s => s.id === 'lostcity-content');
const engineSource = lock.sources.find(s => s.id === 'lostcity-engine');

const scriptsDir = path.join(root, 'scripts');
const packDir = path.join(root, 'pack');
const mapsDir = path.join(root, 'maps');

const packs = {
  obj: readPack(path.join(packDir, 'obj.pack')),
  npc: readPack(path.join(packDir, 'npc.pack')),
  loc: readPack(path.join(packDir, 'loc.pack')),
  inv: readPack(path.join(packDir, 'inv.pack'))
};
const reverse = {
  obj: new Map([...packs.obj].map(([id, name]) => [name, id])),
  npc: new Map([...packs.npc].map(([id, name]) => [name, id])),
  loc: new Map([...packs.loc].map(([id, name]) => [name, id])),
  inv: new Map([...packs.inv].map(([id, name]) => [name, id]))
};

function parseAll(ext) {
  const records = new Map();
  for (const file of walk(scriptsDir, f => f.endsWith(ext))) {
    for (const record of parseConfigFile(file, root)) {
      if (!records.has(record.name)) records.set(record.name, record);
    }
  }
  return records;
}
const itemConfigs = parseAll('.obj');
const npcConfigs = parseAll('.npc');
const locConfigs = parseAll('.loc');
const invConfigs = parseAll('.inv');

function actions(record, prefix) {
  return [1, 2, 3, 4, 5].map(i => one(record, `${prefix}${i}`)).filter(v => v && v !== 'hidden');
}

function paramMap(record) {
  const map = {};
  for (const [key, value] of record.params) {
    if (key in map) {
      if (!Array.isArray(map[key])) map[key] = [map[key]];
      map[key].push(value);
    } else {
      map[key] = value;
    }
  }
  return map;
}

function reqFields(pm) {
  const req = {};
  for (const [k, v] of Object.entries(pm)) {
    if (/level|require|quest/i.test(k)) req[k] = v;
  }
  return req;
}

const items = [];
const itemById = new Map();
for (const [id, identifier] of packs.obj) {
  const rec = itemConfigs.get(identifier) ?? null;
  const pm = rec ? paramMap(rec) : {};
  const noted = identifier.startsWith('cert_') || pm.certlink !== undefined || pm.certtemplate !== undefined;
  const baseIdentifier = identifier.startsWith('cert_') ? identifier.slice(5) : (pm.certlink ?? null);
  let name = rec ? one(rec, 'name', null) : null;
  let nameKind = rec && name ? 'source' : null;
  if (!name && noted && baseIdentifier) {
    const base = packs.obj.get(reverse.obj.get(baseIdentifier));
    const baseRec = itemConfigs.get(baseIdentifier);
    const baseName = baseRec ? one(baseRec, 'name', null) : null;
    if (baseName) {
      name = `${baseName} (noted)`;
      nameKind = 'derived';
    }
  }
  const notedVariant = reverse.obj.get(`cert_${identifier}`);
  const record = {
    id,
    identifier,
    name,
    nameKind,
    description: rec ? one(rec, 'desc', null) : null,
    stackable: rec ? bool(one(rec, 'stackable')) : noted,
    members: rec ? bool(one(rec, 'members')) : false,
    tradeable: rec ? (one(rec, 'tradeable') === undefined ? null : bool(one(rec, 'tradeable'))) : null,
    cost: rec ? num(one(rec, 'cost')) ?? null : null,
    weightGrams: rec ? parseWeight(one(rec, 'weight')) : null,
    category: rec ? one(rec, 'category', null) : null,
    wearSlot: rec ? one(rec, 'wearpos', null) : null,
    inventoryActions: rec ? actions(rec, 'iop') : [],
    groundActions: rec ? actions(rec, 'op') : [],
    noted,
    baseIdentifier,
    notedVariantId: notedVariant ?? null,
    requirements: reqFields(pm),
    params: pm,
    source: {
      config: rec ? { file: rec.file, line: rec.line } : null,
      pack: 'pack/obj.pack',
      repository: source.url,
      branch: source.branch,
      commit: source.commit
    },
    partial: !rec
  };
  items.push(record);
  itemById.set(id, record);
}

function parseWeight(value) {
  if (!value) return null;
  const m = /^(-?\d+(?:\.\d+)?)\s*(kg|oz|lb|g)$/i.exec(value.trim());
  if (!m) return null;
  const n = Number(m[1]);
  const unit = m[2].toLowerCase();
  const grams = unit === 'kg' ? n * 1000 : unit === 'oz' ? n * 28.3495 : unit === 'lb' ? n * 453.592 : n;
  return Math.round(grams);
}

const npcs = [];
const npcById = new Map();
for (const [id, identifier] of packs.npc) {
  const rec = npcConfigs.get(identifier) ?? null;
  const pm = rec ? paramMap(rec) : {};
  const vis = rec ? one(rec, 'vislevel', null) : null;
  const record = {
    id,
    identifier,
    name: rec ? one(rec, 'name', null) : null,
    description: rec ? one(rec, 'desc', null) : null,
    size: rec ? num(one(rec, 'size')) ?? 1 : null,
    combatLevel: vis && vis !== 'hide' && Number.isFinite(Number(vis)) ? Number(vis) : null,
    hitpoints: rec ? num(one(rec, 'hitpoints')) ?? null : null,
    attack: rec ? num(one(rec, 'attack')) ?? null : null,
    strength: rec ? num(one(rec, 'strength')) ?? null : null,
    defence: rec ? num(one(rec, 'defence')) ?? null : null,
    magic: rec ? num(one(rec, 'magic')) ?? null : null,
    ranged: rec ? num(one(rec, 'ranged')) ?? null : null,
    wanderRange: rec ? num(one(rec, 'wanderrange')) ?? null : null,
    actions: rec ? actions(rec, 'op') : [],
    category: rec ? one(rec, 'category', null) : null,
    ownedShop: pm.owned_shop ?? null,
    shopTitle: pm.shop_title ?? null,
    requirements: reqFields(pm),
    params: pm,
    spawnCount: 0,
    spawns: [],
    source: {
      config: rec ? { file: rec.file, line: rec.line } : null,
      pack: 'pack/npc.pack',
      repository: source.url,
      branch: source.branch,
      commit: source.commit
    },
    partial: !rec
  };
  npcs.push(record);
  npcById.set(id, record);
}

const locs = [];
const locById = new Map();
for (const [id, identifier] of packs.loc) {
  const rec = locConfigs.get(identifier) ?? null;
  const pm = rec ? paramMap(rec) : {};
  const category = rec ? one(rec, 'category', null) : null;
  const acts = rec ? actions(rec, 'op') : [];
  const transportLike = /door|gate|stair|ladder|boat|ship|portal|teleport|gangplank|manhole|shortcut|trapdoor|cave/i.test(`${identifier} ${category ?? ''} ${rec ? one(rec, 'name', '') : ''}`);
  const interactive = acts.length > 0 || transportLike || /tree|rock|mining|fishing|bank|chest|furnace|range|altar|anvil|spinning|loom|water/i.test(`${identifier} ${category ?? ''} ${rec ? one(rec, 'name', '') : ''}`);
  const record = {
    id,
    identifier,
    name: rec ? one(rec, 'name', null) : null,
    description: rec ? one(rec, 'desc', null) : null,
    size: { width: rec ? num(one(rec, 'width')) ?? 1 : null, length: rec ? num(one(rec, 'length')) ?? 1 : null },
    actions: acts,
    category,
    transport: transportLike,
    interactive,
    nextStage: pm.next_loc_stage ?? null,
    requirements: reqFields(pm),
    params: pm,
    spawnCount: 0,
    spawns: [],
    spawnSources: [],
    source: {
      config: rec ? { file: rec.file, line: rec.line } : null,
      pack: 'pack/loc.pack',
      repository: source.url,
      branch: source.branch,
      commit: source.commit
    },
    partial: !rec
  };
  locs.push(record);
  locById.set(id, record);
}

const interactiveLocIds = new Set(locs.filter(l => l.interactive).map(l => l.id));

const objSpawns = [];
const mapFiles = walk(mapsDir, f => f.endsWith('.jm2'));
for (const file of mapFiles) {
  const text = readText(file);
  const lines = text.split(/\r?\n/);
  const base = path.basename(file, '.jm2');
  const mm = /^m(\d+)_(\d+)$/.exec(base);
  if (!mm) continue;
  const regionX = Number(mm[1]);
  const regionZ = Number(mm[2]);
  const mapFile = rel(root, file);
  let section = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('====')) {
      section = line.includes('LOC') ? 'loc' : line.includes('NPC') ? 'npc' : line.includes('OBJ') ? 'obj' : null;
      continue;
    }
    if (!section || !line) continue;
    const head = /^(\d) (\d+) (\d+):\s*(.*)$/.exec(line);
    if (!head) continue;
    const level = Number(head[1]);
    const x = regionX * 64 + Number(head[2]);
    const z = regionZ * 64 + Number(head[3]);
    const parts = head[4].trim().split(/\s+/).map(Number);
    if (!parts.length || parts.some(n => !Number.isFinite(n))) continue;
    if (section === 'npc') {
      const npc = npcById.get(parts[0]);
      if (npc) {
        npc.spawnCount++;
        npc.spawns.push([x, z, level]);
        if (!npc.spawnSources) npc.spawnSources = [];
        if (!npc.spawnSources.includes(mapFile)) npc.spawnSources.push(mapFile);
      }
    } else if (section === 'obj') {
      const obj = itemById.get(parts[0]);
      if (obj) {
        objSpawns.push({ id: parts[0], identifier: obj.identifier, name: obj.name, count: parts[1] ?? 1, x, z, level, source: { map: mapFile, repository: source.url, branch: source.branch, commit: source.commit } });
      }
    } else if (section === 'loc') {
      const ids = parts.length % 3 === 0 && parts.length > 3
        ? Array.from({ length: parts.length / 3 }, (_, p) => parts[p * 3])
        : [parts[0]];
      for (const id of ids) {
        const loc = locById.get(id);
        if (!loc) continue;
        loc.spawnCount++;
        if (interactiveLocIds.has(id)) {
          loc.spawns.push([x, z, level]);
          if (!loc.spawnSources.includes(mapFile)) loc.spawnSources.push(mapFile);
        } else if (!loc.spawnSources.includes(mapFile)) {
          loc.spawnSources.push(mapFile);
        }
      }
    }
  }
}

// keep spawn arrays compact but usable
function compactSpawns(list) {
  const seen = new Set();
  const out = [];
  for (const s of list) {
    const key = s.join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(s);
  }
  return out;
}
for (const npc of npcs) npc.spawns = compactSpawns(npc.spawns);
for (const loc of locs) loc.spawns = compactSpawns(loc.spawns);

// shops
const shopInvIds = new Set();
const shops = [];
for (const [id, identifier] of packs.inv) {
  const rec = invConfigs.get(identifier) ?? null;
  if (!rec) continue;
  const stock = [];
  for (let i = 1; i <= 40; i++) {
    const raw = one(rec, `stock${i}`);
    if (!raw) continue;
    const [itemIdentifier, count, price] = raw.split(',');
    const itemId = reverse.obj.get(itemIdentifier) ?? null;
    const item = itemId !== null ? itemById.get(itemId) : null;
    stock.push({
      slot: i,
      identifier: itemIdentifier,
      id: itemId,
      name: item?.name ?? null,
      count: Number(count),
      price: Number(price)
    });
  }
  const referencedBy = npcs.filter(n => n.ownedShop === identifier);
  if (!stock.length && !referencedBy.length) continue;
  // Shared inventories with prices are player-facing shops. Temp/null-scope
  // inventories are crafting/smithing templates, not shops.
  if (!referencedBy.length && one(rec, 'scope', null) !== 'shared') continue;
  shopInvIds.add(identifier);
  shops.push({
    id,
    identifier,
    restock: bool(one(rec, 'restock')),
    stackAll: bool(one(rec, 'stackall')),
    allStock: bool(one(rec, 'allstock')),
    scope: one(rec, 'scope', null),
    size: num(one(rec, 'size')) ?? null,
    stock,
    keepers: referencedBy.map(n => ({ id: n.id, identifier: n.identifier, name: n.name, title: n.shopTitle, spawns: n.spawns })),
    title: referencedBy.map(n => n.shopTitle).find(Boolean) ?? null,
    source: {
      config: { file: rec.file, line: rec.line },
      pack: 'pack/inv.pack',
      repository: source.url,
      branch: source.branch,
      commit: source.commit
    }
  });
}

// dbrow tables (woodcutting, mining)
function parseDbRows() {
  const rows = [];
  for (const file of walk(scriptsDir, f => f.endsWith('.dbrow'))) {
    for (const rec of parseConfigFile(file, root)) {
      const table = one(rec, 'table');
      if (!table) continue;
      const data = {};
      for (const value of all(rec, 'data')) {
        const comma = value.indexOf(',');
        const key = comma === -1 ? value : value.slice(0, comma);
        const val = comma === -1 ? '' : value.slice(comma + 1);
        if (!(key in data)) data[key] = [];
        data[key].push(val);
      }
      rows.push({ name: rec.name, table, data, source: { file: rec.file, line: rec.line } });
    }
  }
  return rows;
}
const dbRows = parseDbRows();

const resources = [];
for (const row of dbRows) {
  if (row.table === 'woodcutting_trees') {
    const locIds = (row.data.tree ?? []).map(name => reverse.loc.get(name)).filter(v => v !== undefined);
    const rawExp = Number(row.data.productexp?.[0] ?? 0);
    resources.push({
      skill: 'woodcutting',
      kind: 'tree',
      table: row.table,
      row: row.name,
      identifiers: row.data.tree ?? [],
      locIds,
      level: Number(row.data.levelrequired?.[0] ?? 0),
      experience: rawExp / 10,
      experienceInternal: rawExp,
      product: row.data.product?.[0] ?? null,
      productId: reverse.obj.get(row.data.product?.[0] ?? '') ?? null,
      respawnTicks: Number(row.data.respawnrate?.[0] ?? 0),
      successChance: (row.data.successchance ?? []).map(v => {
        const [tool, low, high] = v.split(',');
        return { tool, low: Number(low), high: Number(high) };
      }),
      spawns: locIds.flatMap(id => (locById.get(id)?.spawns ?? []).map(s => [...s, id])),
      source: { file: row.source.file, line: row.source.line, repository: source.url, branch: source.branch, commit: source.commit }
    });
  } else if (row.table === 'mining_table') {
    const locIds = (row.data.rock ?? []).map(name => reverse.loc.get(name)).filter(v => v !== undefined);
    const rawExp = Number(row.data.rock_exp?.[0] ?? 0);
    resources.push({
      skill: 'mining',
      kind: 'rock',
      table: row.table,
      row: row.name,
      identifiers: row.data.rock ?? [],
      locIds,
      oreName: row.data.ore_name?.[0] ?? null,
      product: row.data.rock_output?.[0] ?? null,
      productId: reverse.obj.get(row.data.rock_output?.[0] ?? '') ?? null,
      level: Number(row.data.rock_level?.[0] ?? 0),
      experience: rawExp / 10,
      experienceInternal: rawExp,
      successChance: (row.data.rock_successchance ?? []).map(v => {
        const [low, high] = v.split(',');
        return { low: Number(low), high: Number(high) };
      }),
      respawnTicks: Number(row.data.rock_respawnrate?.[0] ?? 0),
      spawns: locIds.flatMap(id => (locById.get(id)?.spawns ?? []).map(s => [...s, id])),
      source: { file: row.source.file, line: row.source.line, repository: source.url, branch: source.branch, commit: source.commit }
    });
  }
}

// fishing spots (NPCs with fishing actions/categories)
const fishingCategories = new Set();
for (const npc of npcs) {
  if (!npc.category) continue;
  if (/fish|whirlpool/i.test(npc.category) || npc.actions.some(a => /fish|net|bait|lure|cage|harpoon/i.test(a))) {
    fishingCategories.add(npc.category);
    resources.push({
      skill: 'fishing',
      kind: 'spot',
      npcId: npc.id,
      identifier: npc.identifier,
      name: npc.name,
      actions: npc.actions,
      category: npc.category,
      spawnCount: npc.spawnCount,
      spawns: npc.spawns,
      source: { file: npc.source.config?.file ?? null, line: npc.source.config?.line ?? null, repository: source.url, branch: source.branch, commit: source.commit }
    });
  }
}

// Nearest bank is derived from public bank booth/chest spawns. It is a
// convenience estimate, not proof that the bank is reachable or unlocked.
const bankPoints = locs
  .filter(loc => loc.actions.length > 0 && /^(Bank booth|Bank chest)$/i.test(loc.name ?? ''))
  .flatMap(loc => loc.spawns.map(([x, z, level]) => ({ name: loc.name, x, z, level })));
for (const resource of resources) {
  const spawns = Array.isArray(resource.spawns) ? resource.spawns : [];
  if (!spawns.length || !bankPoints.length) continue;
  let best = null;
  for (const [x, z, level] of spawns) {
    for (const bank of bankPoints) {
      const distance = Math.max(Math.abs(x - bank.x), Math.abs(z - bank.z)) + Math.abs(level - bank.level) * 64;
      if (!best || distance < best.distance) best = { ...bank, distance };
    }
  }
  if (best) resource.nearestBank = best;
}

// quests
const quests = [];
const questDirs = fs.readdirSync(path.join(scriptsDir, 'quests'), { withFileTypes: true })
  .filter(e => e.isDirectory() && e.name.startsWith('quest_'))
  .sort((a, b) => a.name.localeCompare(b.name));
for (const dir of questDirs) {
  const dirPath = path.join(scriptsDir, 'quests', dir.name);
  const files = walk(dirPath, f => f.endsWith('.rs2'));
  let journal = null;
  let journalName = null;
  let journalText = '';
  for (const file of files) {
    const text = readText(file);
    const name = readQuestJournalName(text);
    if (name) {
      journal = file;
      journalName = name;
      journalText = text;
      break;
    }
  }
  const allText = files.map(f => readText(f)).join('\n');
  const skillReqs = [...allText.matchAll(/stat_base\((\w+)\)\s*>=\s*(\d+)/g)].map(m => ({ skill: m[1], level: Number(m[2]) }));
  const questPointReqs = [...allText.matchAll(/%qp\s*<\s*(\d+)/g)].map(m => ({ questPoints: Number(m[1]) }));
  const mentionedItems = [...new Set([...allText.matchAll(/inv_total\(inv,\s*(\w+)\)/g)].map(m => m[1]))];
  const start = /\$text\s*=\s*"([^"]+)"/.exec(journalText || allText);
  const record = {
    identifier: dir.name.replace(/^quest_/, ''),
    folder: rel(root, dirPath),
    name: journalName,
    startHint: start ? start[1].replace(/@\w+@/g, '').replace(/\|/g, ' ').trim() : null,
    requirements: {
      skills: dedupe(skillReqs),
      questPoints: questPointReqs.length ? Math.max(...questPointReqs.map(q => q.questPoints)) : null,
      itemsMentioned: mentionedItems
    },
    journalFile: journal ? rel(root, journal) : null,
    source: { repository: source.url, branch: source.branch, commit: source.commit },
    partial: !journalName
  };
  quests.push(record);
}
function dedupe(list) {
  const seen = new Set();
  return list.filter(x => {
    const k = JSON.stringify(x);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// transport index
const transport = locs.filter(l => l.transport).map(l => ({
  id: l.id,
  identifier: l.identifier,
  name: l.name,
  actions: l.actions,
  category: l.category,
  nextStage: l.nextStage,
  spawnCount: l.spawnCount,
  spawnLocations: 'data/game/loc-locations.json#' + l.id,
  source: l.source
}));

// interfaces (names and source only; no packet/interface internals)
const interfaces = walk(scriptsDir, f => f.endsWith('.if')).map(file => {
  const text = readText(file);
  const names = [...text.matchAll(/^\[([^\]]+)\]/gm)].map(m => m[1]).filter(n => !/^com_\d+$/.test(n));
  return { file: rel(root, file), components: names.slice(0, 200), componentCount: names.length, source: { repository: source.url, branch: source.branch, commit: source.commit } };
}).filter(x => x.componentCount);

function write(name, data) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, name), JSON.stringify(data, null, 2) + '\n');
}

const meta = {
  schemaVersion: 1,
  generatedAt: process.env.GENERATED_AT ?? `${source.verifiedAt}T00:00:00.000Z`,
  revision: 289,
  revisionLabel: '17 January 2005',
  source: {
    repository: source.url,
    branch: source.branch,
    commit: source.commit,
    engineRepository: engineSource.url,
    engineBranch: engineSource.branch,
    engineCommit: engineSource.commit
  },
  evidence: {
    'source-verified': 'Parsed directly from revision 289 Content config, map or pack files.',
    'derived': 'Computed from source files, e.g. noted-item display names and nearest data joins.',
    'unverified': 'Not confirmed on the live rs2b2t server. Upstream mechanics can differ from live behaviour.'
  },
  limitations: [
    'Interactive loc coordinates are stored compactly in data/game/loc-locations.json. Decorative locs keep a spawn count but omit coordinate arrays to keep the repository and website small.',
    'Quest requirements are extracted from journal scripts where present. Rewards and some prerequisites are not reliably machine-readable and are marked partial.',
    'Fishing spot requirements are documented as levels mentioned in spot scripts; they are not individually joined to every spot variant.',
    'Map coordinates can include quest, minigame or instance map squares outside the ordinary surface world. They are source placements, not proof of reachability or access.',
    'Conditional access requirements such as quests, keys, tolls and quest-locked areas are not fully modelled in the game datasets. Verify them in game.'
  ]
};

for (const resource of resources) {
  resource.spawnCount = Array.isArray(resource.spawns) ? resource.spawns.length : (resource.spawnCount ?? 0);
}

// Store interactive loc coordinates compactly, then strip the arrays from the
// main loc index so the dataset stays searchable without duplicating megabytes.
const locLocations = {};
for (const loc of locs) {
  if (loc.spawns.length) locLocations[loc.id] = loc.spawns.map(([x, z, level]) => `${x},${z},${level}`).join(';');
}
for (const loc of locs) {
  loc.hasSpawnCoordinates = loc.spawns.length > 0;
  delete loc.spawns;
}
write('items.json', { meta, records: items });
write('npcs.json', { meta, records: npcs });
write('locs.json', { meta, records: locs });
write('loc-locations.json', {
  meta: {
    ...meta,
    format: 'records is an object keyed by loc id. Each value is a semicolon-separated list of x,z,level spawn coordinates from maps/*.jm2.',
    note: 'Decorative locs without coordinates only have spawnCount in locs.json.'
  },
  records: locLocations
});
write('shops.json', { meta, records: shops });
write('quests.json', { meta, records: quests });
write('resources.json', { meta, records: resources });
write('transport.json', { meta, records: transport });
write('ground-items.json', { meta, records: objSpawns });
write('interfaces.json', { meta, records: interfaces });
write('summary.json', {
  meta,
  counts: {
    items: items.length,
    itemsWithConfig: items.filter(i => !i.partial).length,
    notedVariants: items.filter(i => i.noted).length,
    npcs: npcs.length,
    npcSpawns: npcs.reduce((n, x) => n + x.spawnCount, 0),
    locs: locs.length,
    interactiveLocs: locs.filter(l => l.interactive).length,
    locSpawns: locs.reduce((n, x) => n + x.spawnCount, 0),
    interactiveLocSpawns: Object.values(locLocations).reduce((n, s) => n + s.split(';').length, 0),
    groundItemSpawns: objSpawns.length,
    shops: shops.length,
    quests: quests.length,
    resources: resources.length,
    transportLocs: transport.length,
    interfaces: interfaces.length
  }
});
console.log(JSON.stringify(JSON.parse(fs.readFileSync(path.join(outDir, 'summary.json'), 'utf8')).counts, null, 2));










