#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const api = JSON.parse(fs.readFileSync('data/api/api.json', 'utf8'));
const summary = JSON.parse(fs.readFileSync('data/game/summary.json', 'utf8'));
const lock = JSON.parse(fs.readFileSync('sources.lock.json', 'utf8'));
const apiSource = lock.sources.find(s => s.id === 'rs2b0t');
const content = lock.sources.find(s => s.id === 'lostcity-content');
const engine = lock.sources.find(s => s.id === 'lostcity-engine');

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function stripFrontmatter(text) {
  return text.replace(/^---[\s\S]*?---\s*/, '');
}

function writeRoot(file, text) {
  text = text.replace(/ -{2,} /g, ' - ');
  fs.writeFileSync(file, text.endsWith('\n') ? text : text + '\n');
  const publicFile = file.startsWith('llms') || file === 'AGENTS.md'
    ? path.join('docs/public/ai', file)
    : null;
  if (publicFile) {
    fs.mkdirSync(path.dirname(publicFile), { recursive: true });
    fs.writeFileSync(publicFile, text.endsWith('\n') ? text : text + '\n');
  }
}

const evidence = `Evidence boundary: API signatures and game records are source-verified from the pinned public revisions. They are not tested against the live rs2b2t server. Upstream Lost City behaviour can differ from live behaviour.`;

const rules = `Rules for assistants:
- Import only from @rs2b0t/api.
- Use exact signatures from llms-api.txt or /api/reference/. Do not invent methods.
- Use revision 289 data from llms-game.txt or /game/; label it upstream-derived.
- Never invent coordinates, IDs, requirements, prices or stock.
- Use async/await and Execution waits, not setTimeout/setInterval.
- interact()/teleport() returning true means dispatch, not completion. Confirm with observable state.
- Generate complete, buildable scripts with defineBot as the default export.
- Disclose uncertainty and do not claim live testing.
- Never use packet APIs, internal modules, opcodes or exploit techniques.`;

const llms = `# rs2b2t developer hub ------------------ AI index

Revision 289 external scripting knowledge base for rs2b2t.

Pinned API source: ${apiSource.url} @ ${apiSource.commit}
Pinned game source: ${content.url} branch ${content.branch} @ ${content.commit}
Pinned engine: ${engine.url} branch ${engine.branch} @ ${engine.commit}

${evidence}

## Files

- llms-full.txt ------------------ combined core context and links
- llms-api.txt ------------------ exact public API signatures and members
- llms-game.txt ------------------ game dataset summary, schema and counts
- llms-mechanics.txt ------------------ ticks, movement, inventory, banking, skills, combat, completion
- llms-examples.txt ------------------ original example script sources
- llms-troubleshooting.txt ------------------ troubleshooting guide
- data/api/api.json ------------------ machine-readable API dataset
- data/game/*.json ------------------ machine-readable revision 289 game datasets
- AGENTS.md ------------------ repository instructions for coding agents

${rules}

## Quick links

- API reference: /api/reference/
- Game database: /game/
- Mechanics: /mechanics/
- Cookbook: /cookbook/
- Troubleshooting: /troubleshooting/
- Starter prompt: /ai/starter-prompt
`;

const apiLines = [];
apiLines.push('# rs2b2t public external API');
apiLines.push('');
apiLines.push(evidence);
apiLines.push('');
apiLines.push(`Runtime exports: ${api.stats.runtimeExports}. Public external exports: ${api.stats.publicExports}. Runtime/declaration drift: ${api.stats.runtimeDrift}. Documented members: ${api.stats.documentedMembers}.`);
apiLines.push('');
apiLines.push('ABI-only internal names are intentionally excluded from the public import contract.');
apiLines.push('');
for (const entry of api.exports) {
  apiLines.push(`## ${entry.name}`);
  apiLines.push('');
  apiLines.push('```ts');
  apiLines.push((entry.signature || entry.type || `export const ${entry.name}: unknown;`).replace(/\/\*\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim());
  apiLines.push('```');
  if (entry.description) {
    apiLines.push('');
    apiLines.push(entry.description);
  }
  if (entry.members?.length) {
    apiLines.push('');
    for (const member of entry.members) {
      apiLines.push(`- ${member.name}: \`${member.signature.replace(/\/\*\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim()}\`${member.description ? ` ------------------ ${member.description}` : ''}`);
    }
  }
  apiLines.push('');
}
apiLines.push('## Events');
apiLines.push('');
for (const event of api.events) apiLines.push(`- ${event.name}: ${event.payload}`);
apiLines.push('');
apiLines.push('## Type-only declarations');
apiLines.push('');
for (const entry of api.typeDeclarations ?? []) {
  apiLines.push(`### ${entry.name}`);
  apiLines.push('');
  apiLines.push('```ts');
  apiLines.push(String(entry.type || entry.signature).replace(/\/\*\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim());
  apiLines.push('```');
  apiLines.push('');
}

const counts = summary.counts;
const gameLines = [];
gameLines.push('# rs2b2t revision 289 game data');
gameLines.push('');
gameLines.push(evidence);
gameLines.push('');
gameLines.push(`Source: ${content.url} branch ${content.branch} commit ${content.commit}. Engine: ${engine.url} branch ${engine.branch} commit ${engine.commit}.`);
gameLines.push('');
gameLines.push('## Dataset counts');
gameLines.push('');
for (const [key, value] of Object.entries(counts)) gameLines.push(`- ${key}: ${value}`);
gameLines.push('');
gameLines.push('## Datasets');
gameLines.push('');
gameLines.push('- data/game/items.json ------------------ items, noted variants, equipment slots, actions, source parameters');
gameLines.push('- data/game/npcs.json ------------------ NPCs, combat stats, actions, shops, spawns');
gameLines.push('- data/game/locs.json ------------------ world objects, actions, categories, spawn counts');
gameLines.push('- data/game/loc-locations.json ------------------ compact coordinate map for interactive locs (id -> "x,z,level;...")');
gameLines.push('- data/game/shops.json ------------------ shop stock, prices, keepers');
gameLines.push('- data/game/quests.json ------------------ journal names, start hints, extracted requirements');
gameLines.push('- data/game/resources.json ------------------ woodcutting, mining and fishing resources');
gameLines.push('- data/game/transport.json ------------------ doors, gates, stairs, ladders, boats, portals and config stages');
gameLines.push('- data/game/ground-items.json ------------------ ground item spawns');
gameLines.push('- data/game/summary.json ------------------ counts and limitations');
gameLines.push('');
gameLines.push('## Schema');
gameLines.push('');
gameLines.push('All datasets use { meta, records }. Each record has source provenance where available. Evidence labels: source-verified, derived, runtime-tested (not claimed here), unverified.');
gameLines.push('');
gameLines.push('## Key fields');
gameLines.push('');
gameLines.push('- items: id, identifier, name, stackable, members, cost, wearSlot, inventoryActions, groundActions, noted, baseIdentifier, requirements, params');
gameLines.push('- npcs: id, identifier, name, combatLevel, hitpoints, attack, strength, defence, actions, ownedShop, spawnCount, spawns [[x,z,level]]');
gameLines.push('- locs: id, identifier, name, actions, category, transport, interactive, spawnCount, nextStage');
gameLines.push('- loc-locations: records[id] = "x,z,level;x,z,level;..." for interactive loc coordinates');
gameLines.push('- shops: identifier, title, stock [{ identifier, id, name, count, price }], keepers [{ id, name, spawns }]');
gameLines.push('- quests: identifier, name, startHint, requirements { skills, questPoints, itemsMentioned }, journalFile, partial');
gameLines.push('- resources: skill, kind, level, experience (player XP), experienceInternal (source tenths), product, identifiers, spawns, nearestBank, source');
gameLines.push('- transport: id, identifier, name, actions, category, nextStage, spawnCount');
gameLines.push('');
gameLines.push('## Query examples');
gameLines.push('');
gameLines.push('```js');
gameLines.push("const items = require('./data/game/items.json').records;");
gameLines.push("const axe = items.find(i => i.identifier === 'bronze_axe');");
gameLines.push("const zeke = require('./data/game/shops.json').records.find(s => s.identifier === 'scimitarshop');");
gameLines.push('```');
gameLines.push('');
gameLines.push('## Limitations');
gameLines.push('');
for (const item of summary.meta.limitations) gameLines.push(`- ${item}`);
gameLines.push('');

const mechanicsFiles = fs.readdirSync('docs/mechanics').filter(f => f.endsWith('.md')).sort();
const mechanics = ['# rs2b2t game mechanics excerpts', '', evidence, ''];
for (const file of mechanicsFiles) {
  mechanics.push(`\n<!-- docs/mechanics/${file} -->\n`);
  mechanics.push(stripFrontmatter(read(path.join('docs/mechanics', file))).trim());
  mechanics.push('');
}

const exampleFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.ts')) exampleFiles.push(full);
  }
}
walk('examples');
exampleFiles.sort();
const examples = ['# rs2b2t original example scripts', '', evidence, '', 'All examples compile under strict TypeScript against the official declaration and build as ESM with @rs2b0t/api external.', ''];
for (const file of exampleFiles) {
  examples.push(`\n## ${file}\n`);
  examples.push('```ts');
  examples.push(read(file).trim());
  examples.push('```');
  examples.push('');
}

const troubleshooting = ['# rs2b2t troubleshooting', '', stripFrontmatter(read('docs/troubleshooting/index.md')).trim(), ''];

const full = [];
full.push('# rs2b2t developer hub ------------------ full core context');
full.push('');
full.push(`Generated from the pinned public sources on ${new Date().toISOString().slice(0, 10)}.`);
full.push('');
full.push(evidence);
full.push('');
full.push(rules);
full.push('');
full.push('## Repository map');
full.push('');
full.push('- API signatures: llms-api.txt, data/api/api.json, /api/reference/');
full.push('- Game data: llms-game.txt, data/game/*.json, /game/');
full.push('- Mechanics: llms-mechanics.txt, /mechanics/');
full.push('- Examples: llms-examples.txt, /cookbook/');
full.push('- Troubleshooting: llms-troubleshooting.txt, /troubleshooting/');
full.push('');
for (const file of ['docs/guide/index.md', 'docs/guide/bot-lifecycle.md', 'docs/guide/reliability.md', 'docs/mechanics/index.md', 'docs/mechanics/completion.md', 'docs/cookbook/index.md', 'docs/contributing/provenance.md', 'docs/contributing/licensing.md']) {
  if (fs.existsSync(file)) {
    full.push(`\n<!-- ${file} -->\n`);
    full.push(stripFrontmatter(read(file)).trim());
    full.push('');
  }
}

const agents = `# AGENTS.md

Instructions for coding assistants working in this repository or generating scripts for rs2b2t.

## Ground truth

- Public API: ${apiSource.url} @ ${apiSource.commit}.
- Game data: ${content.url} branch ${content.branch} @ ${content.commit}.
- Engine: ${engine.url} branch ${engine.branch} @ ${engine.commit}.
- ${evidence}

## Generate scripts safely

${rules}

## Repository layout

- docs/ ------------------ VitePress documentation.
- data/api/ ------------------ generated API dataset.
- data/game/ ------------------ generated revision 289 game datasets.
- examples/ ------------------ original type-checked example scripts.
- tools/ ------------------ fetch, extraction, generation and validation.
- vendor/rs2b0t-api/ ------------------ unmodified official declaration for example type-checking.

## Commands

- npm run upstream:fetch
- npm run extract
- npm run audit:members
- npm run generate
- npm run examples:typecheck
- npm run examples:build
- npm run validate
- npm run docs:build
- npm run regenerate

## Hard exclusions

- Never use or document the InTree Packet API, opcode tables, packet-send helpers or exploit techniques.
- Never use internal modules, harness-only helpers, deployment internals or ABI-only names. Use only names in llms-api.txt or /api/reference/.
- Never add private scripts, private methods, credentials, tokens or account information.
- Never claim live-server testing unless it actually happened.
- Never edit workspace/ (ignored upstream checkouts) and never commit them.
`;

writeRoot('llms.txt', llms);
writeRoot('llms-api.txt', apiLines.join('\n'));
writeRoot('llms-game.txt', gameLines.join('\n'));
writeRoot('llms-mechanics.txt', mechanics.join('\n'));
writeRoot('llms-examples.txt', examples.join('\n'));
writeRoot('llms-troubleshooting.txt', troubleshooting.join('\n'));
writeRoot('llms-full.txt', full.join('\n'));
writeRoot('AGENTS.md', agents);

const manifest = {
  schemaVersion: 1,
  generatedAt: `${lock.generatedAt}T00:00:00.000Z`,
  target: { server: 'rs2b2t', revision: 289 },
  sources: lock.sources.map(s => ({ id: s.id, url: s.url, branch: s.branch, commit: s.commit, verifiedAt: s.verifiedAt, license: s.license })),
  counts: {
    apiExports: api.stats.publicExports,
    apiMembers: api.stats.documentedMembers,
    examples: exampleFiles.length,
    ...counts
  },
  aiResources: ['llms.txt', 'llms-full.txt', 'llms-api.txt', 'llms-game.txt', 'llms-mechanics.txt', 'llms-examples.txt', 'llms-troubleshooting.txt', 'AGENTS.md'],
  datasets: ['data/api/api.json', 'data/game/items.json', 'data/game/npcs.json', 'data/game/locs.json', 'data/game/loc-locations.json', 'data/game/shops.json', 'data/game/quests.json', 'data/game/resources.json', 'data/game/transport.json', 'data/game/ground-items.json', 'data/game/summary.json', 'data/schemas/api.schema.json', 'data/schemas/game.schema.json']
};
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
fs.mkdirSync('docs/public/data', { recursive: true });
fs.mkdirSync('docs/public', { recursive: true });
fs.copyFileSync('llms.txt', 'docs/public/llms.txt');
fs.copyFileSync('data/manifest.json', 'docs/public/data/manifest.json');
fs.mkdirSync('docs/public/data/schemas', { recursive: true });
for (const schema of ['api.schema.json', 'game.schema.json']) {
  fs.copyFileSync(path.join('data/schemas', schema), path.join('docs/public/data/schemas', schema));
}
console.log(JSON.stringify({ examples: exampleFiles.length, apiExports: api.stats.publicExports, counts }, null, 2));





// Copy original examples as downloadable static files for GitHub Pages.
function copyExamples(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      copyExamples(full);
      continue;
    }
    if (!entry.name.endsWith('.ts')) continue;
    const rel = path.relative('examples', full);
    const dest = path.join('docs/public/examples', rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(full, dest);
  }
}
copyExamples('examples');


