#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const checks = [];

function ok(name, detail = '') {
  checks.push({ name, status: 'ok', detail });
}
function fail(name, detail) {
  checks.push({ name, status: 'fail', detail });
  errors.push(`${name}: ${detail}`);
}
function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
}
function schemaErrors(value, schema, at = '$') {
  const errors = [];
  if (!schema || typeof schema !== 'object') return errors;
  if (schema.const !== undefined && value !== schema.const) errors.push(`${at}: expected const ${schema.const}`);
  if (schema.enum && !schema.enum.includes(value)) errors.push(`${at}: expected one of ${schema.enum.join(', ')}`);
  const type = schema.type;
  if (type) {
    const types = Array.isArray(type) ? type : [type];
    const actual = value === null ? 'null' : Array.isArray(value) ? 'array' : Number.isInteger(value) ? 'integer' : typeof value;
    const matches = types.some(t => t === actual || (t === 'number' && actual === 'integer'));
    if (!matches) errors.push(`${at}: expected ${types.join('|')}, got ${actual}`);
  }
  if (schema.pattern && typeof value === 'string' && !new RegExp(schema.pattern).test(value)) errors.push(`${at}: does not match ${schema.pattern}`);
  if (schema.minimum !== undefined && typeof value === 'number' && value < schema.minimum) errors.push(`${at}: below minimum ${schema.minimum}`);
  if (schema.required && value && typeof value === 'object') {
    for (const key of schema.required) {
      if (!(key in value)) errors.push(`${at}: missing ${key}`);
    }
  }
  if (schema.properties && value && typeof value === 'object') {
    for (const [key, child] of Object.entries(schema.properties)) {
      if (key in value) errors.push(...schemaErrors(value[key], child, `${at}.${key}`));
    }
  }
  if (schema.items && Array.isArray(value)) {
    value.forEach((item, index) => errors.push(...schemaErrors(item, schema.items, `${at}[${index}]`)));
  }
  return errors;
}
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const lock = readJson('sources.lock.json');
const api = readJson('data/api/api.json');
const gameFiles = [
  'items', 'npcs', 'locs', 'shops', 'quests', 'resources', 'transport', 'ground-items', 'interfaces'
].map(name => ({ name, data: readJson(`data/game/${name}.json`) }));
const locLocations = readJson('data/game/loc-locations.json');
const summary = readJson('data/game/summary.json');
const apiSchema = readJson('data/schemas/api.schema.json');
const gameSchema = readJson('data/schemas/game.schema.json');

// 1. Source lock
if (!Array.isArray(lock.sources) || lock.sources.length < 3) fail('sources.lock', 'expected at least three pinned sources');
else ok('sources.lock', `${lock.sources.length} sources`);
for (const required of ['rs2b0t', 'lostcity-content', 'lostcity-engine', 'lostcity-server']) {
  if (!lock.sources.some(s => s.id === required)) fail('sources.lock', `missing ${required}`);
}
const content = lock.sources.find(s => s.id === 'lostcity-content');
const apiSource = lock.sources.find(s => s.id === 'rs2b0t');
if (content?.branch !== '289') fail('sources.lock', 'content branch is not 289');
else ok('revision 289', `content ${content.commit.slice(0, 12)}`);

// 2. API dataset and pages
const apiSchemaProblems = schemaErrors(api, apiSchema);
if (apiSchemaProblems.length) fail('api.schema', apiSchemaProblems.slice(0, 5).join('; '));
else ok('api.schema', 'valid against data/schemas/api.schema.json');
if (api.source.commit !== apiSource.commit) fail('api.commit', `${api.source.commit} != ${apiSource.commit}`);
else ok('api.commit', apiSource.commit.slice(0, 12));
if (api.stats.runtimeDrift !== 0) fail('api.drift', `${api.stats.runtimeDrift} runtime/declaration drifts`);
else ok('api.drift', 'none');
if (api.stats.publicExports !== api.stats.runtimeExports) fail('api.exports', 'public/runtime export counts differ');
else ok('api.exports', `${api.stats.publicExports} public exports`);
const exportNames = new Set(api.exports.map(e => e.name));
for (const entry of api.exports) {
  if (!fs.existsSync(path.join(root, 'docs/api/reference', `${entry.name}.md`))) {
    fail('api.pages', `missing page for ${entry.name}`);
  }
}
for (const entry of api.typeDeclarations ?? []) {
  if (!fs.existsSync(path.join(root, 'docs/api/reference', `${entry.name}.md`))) {
    fail('api.pages', `missing type page for ${entry.name}`);
  }
}
ok('api.pages', `${api.exports.length} runtime pages + ${(api.typeDeclarations ?? []).length} type pages`);
if (api.excluded.abiOnlyCount !== api.stats.abiOnly) fail('api.excluded', 'ABI-only count differs from stats');
const abiOnlyFile = path.join(root, 'research/abi-only.json');
const abiOnlyNames = fs.existsSync(abiOnlyFile) ? JSON.parse(fs.readFileSync(abiOnlyFile, 'utf8')).abiOnly : [];
for (const name of abiOnlyNames) {
  if (exportNames.has(name)) fail('api.excluded', `${name} appears as a public export`);
  if (fs.existsSync(path.join(root, 'docs/api/reference', `${name}.md`))) fail('api.excluded', `${name} has a generated page`);
}
ok('api.excluded', `${api.excluded.abiOnlyCount} ABI-only names excluded; public dataset publishes the count only`);

// 3. Game datasets
const expectedMeta = ['schemaVersion', 'generatedAt', 'revision', 'source', 'evidence', 'limitations'];
for (const { name, data } of gameFiles) {
  const gameSchemaProblems = schemaErrors(data, gameSchema, `$.${name}`);
  if (gameSchemaProblems.length) fail(`game.${name}.schema`, gameSchemaProblems.slice(0, 5).join('; '));
  if (!Array.isArray(data.records)) {
    fail(`game.${name}`, 'records is not an array');
    continue;
  }
  for (const key of expectedMeta) {
    if (!(key in (data.meta ?? {}))) fail(`game.${name}`, `missing meta.${key}`);
  }
  if (data.meta?.source?.commit !== content.commit) fail(`game.${name}`, 'source commit does not match lock');
  const ids = new Set();
  let duplicates = 0;
  let provenance = 0;
  for (const record of data.records) {
    const id = record.id ?? record.identifier ?? record.npcId;
    if (id !== undefined) {
      if (ids.has(id)) duplicates++;
      ids.add(id);
    }
    if (record.source) provenance++;
  }
  if (duplicates && name !== 'ground-items') fail(`game.${name}`, `${duplicates} duplicate IDs`);
  if (provenance !== data.records.length) fail(`game.${name}`, `${data.records.length - provenance} records without provenance`);
  ok(`game.${name}`, `${data.records.length} records`);
}

// noted item relationships
const itemIds = new Set(gameFiles[0].data.records.map(r => r.id));
for (const item of gameFiles[0].data.records) {
  if (item.notedVariantId !== null && !itemIds.has(item.notedVariantId)) {
    fail('game.items', `${item.identifier} notedVariantId ${item.notedVariantId} missing`);
  }
  if (item.baseIdentifier) {
    const base = gameFiles[0].data.records.find(r => r.identifier === item.baseIdentifier);
    if (!base) fail('game.items', `${item.identifier} base ${item.baseIdentifier} missing`);
  }
}
ok('game.items.relationships', 'noted variants link to base items');

// loc locations
const locIds = new Set(gameFiles[2].data.records.map(r => r.id));
for (const id of Object.keys(locLocations.records)) {
  if (!locIds.has(Number(id))) fail('game.loc-locations', `unknown loc id ${id}`);
  if (!/^-?\d+,-?\d+,-?\d+(;-?\d+,-?\d+,-?\d+)*$/.test(locLocations.records[id])) {
    fail('game.loc-locations', `bad coordinate format for ${id}`);
  }
}
ok('game.loc-locations', `${Object.keys(locLocations.records).length} records`);

// summary counts
if (summary.counts.items !== gameFiles[0].data.records.length) fail('game.summary', 'item count mismatch');
if (summary.counts.npcs !== gameFiles[1].data.records.length) fail('game.summary', 'npc count mismatch');
if (summary.counts.locs !== gameFiles[2].data.records.length) fail('game.summary', 'loc count mismatch');
if (summary.counts.shops !== gameFiles[3].data.records.length) fail('game.summary', 'shop count mismatch');
if (summary.counts.quests !== gameFiles[4].data.records.length) fail('game.summary', 'quest count mismatch');
ok('game.summary', 'counts match');

// 4. Examples
const exampleFiles = walk(path.join(root, 'examples')).filter(f => f.endsWith('.ts'));
const declaredTypes = new Set((api.typeDeclarations ?? []).map(d => d.name));
const unsupported = [];
for (const file of exampleFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const importMatches = [...text.matchAll(/import\s*\{([\s\S]*?)\}\s*from\s*['"]@rs2b0t\/api['"]/g)];
  if (!importMatches.length && text.includes('@rs2b0t/api')) {
    fail('examples.imports', `${path.relative(root, file)} has an unparsed API import`);
  }
  for (const match of importMatches) {
    const names = match[1].split(',').map(part => part.trim()).filter(Boolean);
    for (const raw of names) {
      const name = raw.replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
      if (!exportNames.has(name) && !declaredTypes.has(name)) unsupported.push(`${path.relative(root, file)}: ${name}`);
    }
  }
  if (/from\s+['"](?!@rs2b0t\/api|node:)[^'"]+['"]/.test(text) && /import\s/.test(text)) {
    const bad = [...text.matchAll(/from\s+['"]([^'"]+)['"]/g)].map(m => m[1]).filter(x => x !== '@rs2b0t/api');
    if (bad.length) fail('examples.imports', `${path.relative(root, file)} imports ${bad.join(', ')}`);
  }
  if (!/defineBot/.test(text)) fail('examples.manifest', `${path.relative(root, file)} has no defineBot`);
  if (/setTimeout|setInterval/.test(text)) fail('examples.timers', `${path.relative(root, file)} uses a bare timer`);
}
if (unsupported.length) fail('examples.imports', unsupported.join('; '));
else ok('examples.imports', `${exampleFiles.length} files use supported names only`);
ok('examples.present', `${exampleFiles.length} TypeScript examples`);

// 5. Internal links
function linkTargets() {
  const files = walk(path.join(root, 'docs')).filter(f => f.endsWith('.md'));
  const missing = [];
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    for (const match of text.matchAll(/\]\((\/[^)\s]+)\)/g)) {
      let target = match[1].split('#')[0].split('?')[0];
      if (!target || target === '/') continue;
      const clean = target.replace(/^\//, '').replace(/\/$/, '');
      const candidates = [
        path.join(root, 'docs', `${clean}.md`),
        path.join(root, 'docs', clean, 'index.md'),
        path.join(root, 'docs', clean)
      ];
      if (!candidates.some(candidate => fs.existsSync(candidate))) {
        const staticPath = path.join(root, 'docs/public', target.slice(1));
        if (!fs.existsSync(staticPath)) missing.push(`${path.relative(root, file)} -> ${target}`);
      }
    }
  }
  return missing;
}
const missingLinks = linkTargets();
if (missingLinks.length) fail('docs.links', `${missingLinks.length} missing: ${missingLinks.slice(0, 10).join('; ')}`);
else ok('docs.links', 'all internal links resolve');

// 6. Navigation
const config = fs.readFileSync(path.join(root, 'docs/.vitepress/config.mts'), 'utf8');
if (!config.includes("base: '/rs2b2t-api-docs/'")) fail('docs.base', 'GitHub Pages base path missing');
else ok('docs.base', '/rs2b2t-api-docs/');
const navLinks = [...config.matchAll(/link:\s*'(\/[^']+)'/g)].map(m => m[1]);
const badNav = [];
for (const link of navLinks) {
  const clean = link.replace(/^\//, '').replace(/\/$/, '');
  const candidates = [
    path.join(root, 'docs', `${clean}.md`),
    path.join(root, 'docs', clean, 'index.md'),
    path.join(root, 'docs', clean)
  ];
  if (!candidates.some(candidate => fs.existsSync(candidate))) badNav.push(link);
}
if (badNav.length) fail('docs.nav', badNav.join(', '));
else ok('docs.nav', `${navLinks.length} links`);

// 7. Excluded internal names in generated public resources
const scanFiles = [
  ...walk(path.join(root, 'docs/api/reference')).filter(f => f.endsWith('.md')),
  ...walk(path.join(root, 'examples')).filter(f => f.endsWith('.ts')),
  path.join(root, 'llms-api.txt'),
  path.join(root, 'llms-game.txt'),
  path.join(root, 'llms-mechanics.txt'),
  path.join(root, 'llms-examples.txt')
].filter(f => fs.existsSync(f));
const forbidden = ['questLive', 'EssenceSession', 'PathPublish', 'BUILD_INFO', 'Loadouts'];
const leaks = [];
for (const file of scanFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const term of forbidden) {
    if (new RegExp(`\\b${term}\\b`).test(text)) leaks.push(`${path.relative(root, file)}: ${term}`);
  }
}
if (leaks.length) fail('privacy.excluded', leaks.join('; '));
else ok('privacy.excluded', 'no internal/ABI-only names in public generated resources');

// 8. Private data scan in generated outputs
const privatePatterns = [/36y\/rs2b0t/, /C:\\Users\\/i, /BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/, /(password|secret|token)\s*[:=]\s*\S+/i];
const privateFiles = [
  ...walk(path.join(root, 'data')).filter(f => f.endsWith('.json')),
  ...walk(path.join(root, 'docs/api/reference')).filter(f => f.endsWith('.md')),
  ...walk(path.join(root, 'docs/game')).filter(f => f.endsWith('.md')),
  ...['llms.txt', 'llms-full.txt', 'llms-api.txt', 'llms-game.txt', 'llms-mechanics.txt', 'llms-examples.txt', 'llms-troubleshooting.txt'].map(f => path.join(root, f))
].filter(f => fs.existsSync(f));
const privateLeaks = [];
for (const file of privateFiles) {
  const text = fs.readFileSync(file, 'utf8');
  for (const pattern of privatePatterns) {
    if (pattern.test(text)) privateLeaks.push(`${path.relative(root, file)}: ${pattern}`);
  }
}
if (privateLeaks.length) fail('privacy.private-data', privateLeaks.slice(0, 10).join('; '));
else ok('privacy.private-data', 'no private paths or secrets detected');

// 9. AI resource presence
for (const file of ['AGENTS.md', 'llms.txt', 'llms-full.txt', 'llms-api.txt', 'llms-game.txt', 'llms-mechanics.txt', 'llms-examples.txt', 'llms-troubleshooting.txt', 'data/manifest.json']) {
  if (!fs.existsSync(path.join(root, file))) fail('ai.resources', `missing ${file}`);
}
ok('ai.resources', 'present');

// 10. Reproducibility metadata
if (summary.meta.source.engineCommit !== lock.sources.find(s => s.id === 'lostcity-engine')?.commit) {
  fail('reproducibility', 'engine commit mismatch');
} else {
  ok('reproducibility', 'engine and content commits match lock');
}

const report = {
  generatedAt: new Date().toISOString(),
  status: errors.length ? 'fail' : 'pass',
  checks,
  errors
};
fs.mkdirSync('research', { recursive: true });
fs.writeFileSync('research/validation-report.json', JSON.stringify(report, null, 2) + '\n');
const md = ['# Validation report', '', `Status: **${report.status}**`, ''];
for (const check of checks) md.push(`- ${check.status === 'ok' ? 'PASS' : 'FAIL'} - ${check.name}${check.detail ? `: ${check.detail}` : ''}`);
if (errors.length) {
  md.push('', '## Errors', '');
  for (const error of errors) md.push(`- ${error}`);
}
fs.writeFileSync('research/validation-report.md', md.join('\n') + '\n');

console.log(md.join('\n'));
process.exit(errors.length ? 1 : 0);


