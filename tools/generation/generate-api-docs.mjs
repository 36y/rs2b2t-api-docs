#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const api = JSON.parse(fs.readFileSync('data/api/api.json', 'utf8'));
const outDir = path.resolve('docs/api/reference');
fs.mkdirSync(outDir, { recursive: true });

const core = new Set(['apiVersion', 'defineBot', 'registerScript', 'events', 'SettingsStore']);
const bots = new Set(['AbstractBot', 'LoopingBot', 'TaskBot', 'TreeBot', 'BranchTask', 'LeafTask']);
const world = new Set(['Game', 'Tile', 'Area', 'Traversal', 'DirectNavigator', 'Reachability', 'NAV_PURE_WALK', 'NAV_WITH_TELES']);
const entities = new Set(['Npcs', 'Players', 'Locs', 'GroundItems', 'EntityQuery', 'Npc', 'Player', 'Loc', 'GroundItem']);
const hud = new Set(['Inventory', 'InvItem', 'Equipment', 'Special']);
const banking = new Set(['Bank', 'withdrawOp', 'Banking', 'depositMatcher', 'depositAllExcept', 'matchesCommonBankLoot', 'shouldBankNow', 'parseBankStrategy', 'PERIODIC_BANK_SETTINGS', 'COMMON_BANK_LOOT', 'RANDOM_EVENT_CASKET_ID', 'NEARBY_BANK_RADIUS', 'resolveBankOpenRoute', 'BANK_LOCATIONS', 'bankDistance', 'bankUnlocked', 'nearestBank', 'nearestUsableBank']);
const activities = new Set(['Skills', 'Prayer', 'Quests', 'ChatDialog', 'Shop', 'Trade']);
const acquisition = new Set(['AcquireTask', 'hasAll', 'held']);
const lowLevel = new Set(['reader']);

function groupOf(name) {
  if (core.has(name)) return 'Core runtime';
  if (bots.has(name)) return 'Bot framework';
  if (name === 'Execution') return 'Execution and waiting';
  if (world.has(name)) return 'World and navigation';
  if (entities.has(name)) return 'Entities and queries';
  if (hud.has(name)) return 'Inventory and equipment';
  if (banking.has(name)) return 'Banking';
  if (activities.has(name)) return 'Skills, dialogue, shops and quests';
  if (acquisition.has(name)) return 'Item acquisition';
  if (lowLevel.has(name)) return 'Low-level reader';
  if (/^(FISHING|MINING|WOODCUTTING|ROCK|GAS|WHIRLPOOL|ENT|COW|WALK|RUNE|PICKPOCKET|DEFAULT_BOOTH|MAP_SQUARE|sameMapSquare|locationOptions|boothFields|resolveGatheringLocation|resolveFishMethod|gear|hasFishingGear|missingFishingGear|spotMatchesMethod|resolveRockIds|resolveDestination|nearestCowLocation|needsTollCoins|shouldBootstrapTollCoins|isCowFieldLootTile|isEntNpcId|entNpcOnTile|TOOL_ACQUIRE|FORGETFUL|BOB_VENDOR|NURMOF|GERRANT|HARRY|VARROCK_ANVIL|PICKAXE_SHOP|AXE_SHOP|FISHING_SHOP|AXE_SMITH|AXE_BAR|bestOwnedTier|pickaxeShopOffers|axeShopOffers|bestAffordable|bestSmithable|planBroken|planPickaxe|planAxe|fishingVendor|fishingShop|isFishingBait|withBait|planFishing|buyPlansCost|fishingGearShopCart|planGather|coinsToWithdraw|canFundPlan|acquireKeepNames|shopableMissing|PICKAXES|AXES|TINDERBOX|HAMMER|KNIFE|CHISEL|NEEDLE|pickaxeReq|axeReq|exactTool|tinderboxReq|toolAttackLevel|canWieldTool|bestFromTiers|bestPickaxe|bestAxe|toolKeepNames|hasToolReq|hasAllTools|missingToolLabels|toolKitLabel|toolRestockPlan|bankHasBetter|toolsNeeding|bestHeld|surplusHeld|COINS|BROKEN_|parseToolAcquireMode|TOOL_ACQUIRE_OPTIONS|TOOL_ACQUIRE_SETTING|FORGETFUL_BANK_)/.test(name)) {
    return 'Gathering and automation catalogs';
  }
  return 'Constants and helpers';
}

const groups = new Map();
for (const entry of api.exports) {
  const group = groupOf(entry.name);
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(entry);
}
for (const list of groups.values()) list.sort((a, b) => a.name.localeCompare(b.name));

function esc(value) {
  return String(value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function page(entry) {
  const members = entry.members ?? [];
  const source = `https://github.com/rs2b2t/rs2b0t/blob/${api.source.commit}/packages/rs2b0t-api/index.d.ts`;
  const lines = [];
  lines.push('---');
  lines.push(`title: ${entry.name}`);
  lines.push('---');
  lines.push('');
  lines.push(`# ${entry.name}`);
  lines.push('');
  lines.push(`<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">${entry.kind}</span><span class="api-pill">${members.length} members</span></div>`);
  lines.push('');
  if (entry.description) {
    lines.push(entry.description);
    lines.push('');
  } else {
    lines.push('Exported by the external `@rs2b0t/api` package. The declaration does not add a longer description, so this page does not invent one.');
    lines.push('');
  }
  lines.push('## Signature');
  lines.push('');
  lines.push('```ts');
  const cleanSignature = String(entry.signature || entry.type || `export const ${entry.name}: unknown;`)
    .replace(/\/\*\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim();
  lines.push(cleanSignature);
  lines.push('```');
  lines.push('');
  if (members.length) {
    lines.push('## Members');
    lines.push('');
    lines.push('| Member | Signature | Notes |');
    lines.push('| --- | --- | --- |');
    for (const member of members) {
      const note = member.description || (member.tags?.length ? member.tags.map(t => `@${t.tag} ${t.text}`).join(' ') : '');
      const cleanMember = member.signature.replace(/\/\*\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
      lines.push(`| \`${esc(member.name)}\` | \`${esc(cleanMember)}\` | ${esc(note)} |`);
    }
    lines.push('');
  }
  lines.push('## Behaviour and status');
  lines.push('');
  lines.push('- **Source status:** source verified from the declaration and runtime export at the pinned commit.');
  lines.push('- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.');
  lines.push('- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.');
  lines.push('- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.');
  lines.push('');
  lines.push('## Related');
  lines.push('');
  const related = groups.get(groupOf(entry.name)).filter(x => x.name !== entry.name).slice(0, 12);
  if (related.length) lines.push(related.map(x => `[${x.name}](/api/reference/${x.name})`).join(' - '));
  else lines.push('See the [API reference index](/api/reference/).');
  lines.push('');
  lines.push('## Source');
  lines.push('');
  lines.push(`- Declaration: [\`packages/rs2b0t-api/index.d.ts\`](${source})`);
  lines.push(`- Commit: \`${api.source.commit}\``);
  lines.push(`- ABI boundary: \`src/bot/runtime/abi.ts\``);
  lines.push('');
  return lines.join('\n');
}

for (const entry of api.exports) {
  fs.writeFileSync(path.join(outDir, `${entry.name}.md`), page(entry));
}

function typePage(entry) {
  const source = `https://github.com/rs2b2t/rs2b0t/blob/${api.source.commit}/packages/rs2b0t-api/index.d.ts`;
  const lines = [];
  lines.push('---');
  lines.push(`title: ${entry.name}`);
  lines.push('---');
  lines.push('');
  lines.push(`# ${entry.name}`);
  lines.push('');
  lines.push(`<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">${entry.kind}</span><span class="api-pill">${entry.members.length} members</span></div>`);
  lines.push('');
  lines.push(entry.description || 'Type-only export from the official external declaration. It has no runtime value, so it must be imported with `import type` when used explicitly.');
  lines.push('');
  lines.push('## Declaration');
  lines.push('');
  lines.push('```ts');
  lines.push(String(entry.type || entry.signature).replace(/\/\*\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim());
  lines.push('```');
  lines.push('');
  if (entry.members.length) {
    lines.push('## Fields and members');
    lines.push('');
    lines.push('| Member | Signature | Notes |');
    lines.push('| --- | --- | --- |');
    for (const member of entry.members) {
      const clean = member.signature.replace(/\/\*\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
      lines.push(`| \`${esc(member.name)}\` | \`${esc(clean)}\` | ${esc(member.description)} |`);
    }
    lines.push('');
  }
  lines.push('## Source');
  lines.push('');
  lines.push(`- Declaration: [\`packages/rs2b0t-api/index.d.ts\`](${source})`);
  lines.push(`- Commit: \`${api.source.commit}\``);
  lines.push('');
  return lines.join('\n');
}

for (const entry of api.typeDeclarations ?? []) {
  fs.writeFileSync(path.join(outDir, `${entry.name}.md`), typePage(entry));
}

const index = [];
index.push('---');
index.push('title: Generated API reference');
index.push('---');
index.push('');
index.push('# Generated API reference');
index.push('');
index.push('Every name below is exported by the runtime `@rs2b0t/api` package and declared in its official TypeScript declaration at the pinned upstream commit. Pages are generated from `data/api/api.json`; see [coverage](/api/coverage) for the audit method.');
index.push('');
index.push(`- Runtime exports: **${api.stats.runtimeExports}**`);
index.push(`- Public external exports: **${api.stats.publicExports}**`);
index.push(`- Documented public members: **${api.stats.documentedMembers}**`);
index.push(`- Runtime/declaration drift: **${api.stats.runtimeDrift}**`);
index.push(`- ABI-only names excluded from external docs: **${api.stats.abiOnly}**`);
index.push('');
for (const [group, list] of [...groups.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  index.push(`## ${group}`);
  index.push('');
  index.push(list.map(x => `[${x.name}](/api/reference/${x.name})`).join(' - '));
  index.push('');
}
index.push('## Types and interfaces');
index.push('');
index.push((api.typeDeclarations ?? []).map(x => `[${x.name}](/api/reference/${x.name})`).join(' - '));
index.push('');
index.push('## Events');
index.push('');
index.push('| Event | Payload |');
index.push('| --- | --- |');
for (const event of api.events) {
  index.push(`| \`${esc(event.name)}\` | \`${esc(event.payload)}\` |`);
}
index.push('');
index.push('Subscribe with `this.on(...)` inside a bot, or `events.on(...)` outside one. Bot-scoped subscriptions are removed on stop.');
index.push('');
fs.writeFileSync(path.join(outDir, 'index.md'), index.join('\n'));

const audit = [];
audit.push('---');
audit.push('title: Generated member audit');
audit.push('---');
audit.push('');
audit.push('# Generated API member audit');
audit.push('');
audit.push(`Generated from the pinned public upstream at \`${api.source.commit}\`.`);
audit.push('');
audit.push('| Metric | Count |');
audit.push('| --- | ---: |');
for (const [key, value] of Object.entries(api.stats)) audit.push(`| ${key} | ${value} |`);
audit.push('');
audit.push('## ABI-only names');
audit.push('');
audit.push(`${api.excluded.abiOnlyCount} names are installed on \`globalThis.__rs2b0t\` but are **not** re-exported by \`@rs2b0t/api\`. Their identifiers are intentionally not published in the external dataset; the count is published so the boundary remains auditable. They are excluded from navigation, AI resources and examples.`);
audit.push('');
audit.push('## Declaration-only names');
audit.push('');
audit.push('These are TypeScript types/interfaces, not runtime values:');
audit.push('');
audit.push(api.declarationOnly.map(x => `\`${x}\``).join(', ') || 'None.');
audit.push('');
audit.push('## Internal packet APIs');
audit.push('');
audit.push('The InTree packet API, opcode tables and packet-send helpers are intentionally excluded from this site, generated AI resources and examples.');
audit.push('');
fs.writeFileSync(path.resolve('docs/api/generated-audit.md'), audit.join('\n'));

console.log(JSON.stringify({ pages: api.exports.length, groups: groups.size }, null, 2));

