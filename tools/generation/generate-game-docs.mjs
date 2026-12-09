#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const summary = JSON.parse(fs.readFileSync('data/game/summary.json', 'utf8'));
const counts = summary.counts;
const lock = JSON.parse(fs.readFileSync('sources.lock.json', 'utf8'));
const content = lock.sources.find(s => s.id === 'lostcity-content');
const engine = lock.sources.find(s => s.id === 'lostcity-engine');

function write(file, text) {
  const full = path.resolve(file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, text.endsWith('\n') ? text : text + '\n');
}

write('docs/game/index.md', `---
title: Game Database
---

# Revision 289 game database

This database is extracted from the public Lost City Content repository at revision **289** (17 January 2005), pinned at commit \`${content.commit}\`. The engine used by the Lost City launcher for this revision is Engine-TS branch \`289\`, pinned at \`${engine.commit}\`.

Everything here is **upstream-derived**. It is not a dump of the live rs2b2t server, and upstream data can differ from the live world. See [provenance and accuracy](/contributing/provenance).

## Counts

| Dataset | Records |
| --- | ---: |
| Items (including noted cert variants) | ${counts.items.toLocaleString()} |
| Items with explicit source config | ${counts.itemsWithConfig.toLocaleString()} |
| NPCs | ${counts.npcs.toLocaleString()} |
| NPC map spawns | ${counts.npcSpawns.toLocaleString()} |
| World objects (locs) | ${counts.locs.toLocaleString()} |
| Interactive/resource/transport locs | ${counts.interactiveLocs.toLocaleString()} |
| All loc map placements | ${counts.locSpawns.toLocaleString()} |
| Stored interactive loc coordinates | ${counts.interactiveLocSpawns.toLocaleString()} |
| Ground-item map spawns | ${counts.groundItemSpawns.toLocaleString()} |
| Shops | ${counts.shops.toLocaleString()} |
| Quests | ${counts.quests.toLocaleString()} |
| Resource table rows | ${counts.resources.toLocaleString()} |
| Transport locs | ${counts.transportLocs.toLocaleString()} |
| Interface files | ${counts.interfaces.toLocaleString()} |

## Browse

- [Items](/game/items)
- [NPCs](/game/npcs)
- [World objects](/game/locs)
- [Shops](/game/shops)
- [Quests](/game/quests)
- [Resources](/game/resources)
- [Transport](/game/transport)
- [Ground items and spawns](/game/spawns)
- [Interfaces](/game/interfaces)
- [Dataset schema and limitations](/game/schema)

## Raw data

Machine-readable files live in [\`data/game/\`](https://github.com/36y/rs2b2t-api-docs/tree/main/data/game). The published site also serves them under \`/data/game/\` for the searchable tables and for download.

## Important limitation

Coordinates from maps are source-verified placements, but **do not assume the live rs2b2t world has identical spawns, shops or quest state**. Some coordinates are quest/minigame/instance map squares rather than ordinary surface locations. Conditional access such as quests, keys and tolls is not fully modelled. Treat this as a revision 289 reference and verify important facts in game.
`);

function explorer(title, description, dataset, extra = '') {
  return `---
title: ${title}
---

# ${title}

${description}

<GameDataExplorer dataset="${dataset}" title="${title}" />

${extra}

## Source

- Content: [LostCityRS/Content@\`${content.commit}\`](https://github.com/LostCityRS/Content/tree/${content.commit})
- Engine: [LostCityRS/Engine-TS@\`${engine.commit}\`](https://github.com/LostCityRS/Engine-TS/tree/${engine.commit})
- Raw dataset: [\`data/game/${dataset}.json\`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/${dataset}.json)
`;
}

write('docs/game/items.md', explorer(
  'Items',
  `Item IDs, identifiers, display names, stackability, members status, cost, equipment slots, inventory actions and the public source parameters needed to script item selection. Noted \`cert_\` variants are linked to their base item.`,
  'items',
  `## Verification notes

- \`nameKind: source\` means the name was read directly from a revision 289 \`.obj\` config.
- \`nameKind: derived\` means a noted variant has no standalone name config; the base display name plus " (noted)" is a derived label, not a separate source string.
- \`partial: true\` means the item ID exists in \`pack/obj.pack\` but no matching \`.obj\` config was found. Most of these are certified/noted variants.
- Equipment bonuses and requirements are shown as raw source parameters in the JSON. They are not interpreted into a combat formula here.
`
));

write('docs/game/npcs.md', explorer(
  'NPCs',
  `NPC IDs, identifiers, display names, combat stats, right-click actions, shop ownership, map spawn counts and collected coordinates.`,
  'npcs',
  `## Verification notes

- Combat fields come from the NPC config: \`hitpoints\`, \`attack\`, \`strength\`, \`defence\`, \`magic\` and \`ranged\`.
- \`vislevel=hide\` is represented as \`combatLevel: null\`; it is not guessed.
- Spawns are parsed from the \`==== NPC ====\` section of \`maps/*.jm2\`.
`
));

write('docs/game/locs.md', explorer(
  'World objects',
  `Scenery IDs, names, actions, categories, size, spawn counts and transport relationships. Interactive loc coordinates are stored compactly and loaded on demand.`,
  'locs',
  `## Coordinates

Use the **Show** button in the Coords column. Coordinates are stored in [\`data/game/loc-locations.json\`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/loc-locations.json) as \`id -> "x,z,level;..."\`.

Decorative locs keep a \`spawnCount\` but do not store coordinate arrays. This keeps the repository usable while still indexing all ${counts.locSpawns.toLocaleString()} source placements.

## Verification notes

- \`transport: true\` marks doors, gates, stairs, ladders, boats, portals, manholes and similar traversal objects.
- \`nextStage\` is the public \`next_loc_stage\` parameter where present. It describes a config relationship, not a guaranteed live-server transition.
`
));

write('docs/game/shops.md', explorer(
  'Shops',
  `Shop inventories, stock counts, public prices, restocking flags and their public shopkeeper NPCs.`,
  'shops',
  `## Verification notes

- Stock comes from \`.inv\` configs; prices are the third value of each \`stockN=item,count,price\` line.
- Shopkeeper names and titles come from NPC params such as \`owned_shop\`, \`shop_title\`, \`shop_buy_multiplier\` and \`shop_delta\`.
- Prices are source values, not a live price simulation. rs2b2t may override shop behaviour.
`
));

write('docs/game/quests.md', explorer(
  'Quests',
  `Quest journal names, start hints, skill and quest-point requirements extracted from public journal scripts, and item names mentioned in quest scripts.`,
  'quests',
  `## Verification notes

- Quest names are read from \`~quest_journal("...")} in the source where present.
- Skill requirements are the \`stat_base(skill) >= level\` checks found in that quest's scripts.
- Quest-point requirements are the highest \`%qp < N\` check found.
- Rewards are not reliably machine-readable and are deliberately not invented. \`partial: true\` marks quests without a journal name.
`
));

write('docs/game/resources.md', explorer(
  'Resource locations',
  `Woodcutting tree tables, mining rock tables and fishing spot NPCs from revision 289 content, with levels, XP, products, respawn values and source-derived spawn coordinates.`,
  'resources',
  `## Verification notes

- Woodcutting and mining rows come from public \`.dbtable\`/\`.dbrow\` definitions.
- Fishing entries are fishing-spot NPCs identified by category or fishing actions; they are not a claim that every spot is reachable or active on rs2b2t.
- Spawn coordinates for tree/rock tables are expanded from the loc IDs in the table row.
- \`experience\` is player-facing XP. The source stores tenths of XP; the original value is kept as \`experienceInternal\`.
- \`nearestBank\` is derived from public bank booth/chest spawn coordinates. It is an estimate, not proof that the bank is reachable or unlocked.
`
));

write('docs/game/transport.md', explorer(
  'Transport',
  `Doors, gates, stairs, ladders, boats, portals, manholes and other public traversal scenery, with actions, category and config stage links.`,
  'transport',
  `## Verification notes

- Transport classification is heuristic from the public name, identifier and category. It may include ordinary scenery that merely matches a keyword.
- Destination logic often lives in RuneScript rather than config. \`nextStage\` is only the public config relationship.
- No packet manipulation or bypass technique is documented.
`
));

write('docs/game/spawns.md', `---
title: Spawns
---

# Spawns and ground items

Map spawn data is extracted from the \`==== NPC ====\` and \`==== OBJ ====\` sections of revision 289 \`maps/*.jm2\` files.

## Ground items

<GameDataExplorer dataset="ground-items" title="Ground items" />

## NPC spawns

NPC coordinates are included in [\`data/game/npcs.json\`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/npcs.json) as \`spawns: [[x, z, level], ...]\`.

## All loc placements

The complete loc placement count is ${counts.locSpawns.toLocaleString()}. Coordinates for interactive/resource/transport locs are stored in [\`data/game/loc-locations.json\`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/loc-locations.json). Decorative locs keep \`spawnCount\` only.

## Source

- [LostCityRS/Content@\`${content.commit}\`](https://github.com/LostCityRS/Content/tree/${content.commit})
`);

write('docs/game/schema.md', `---
title: Dataset schema
---

# Dataset schema and provenance

All game datasets use the same envelope:

\`\`\`json
{
  "meta": {
    "schemaVersion": 1,
    "generatedAt": "...",
    "revision": 289,
    "revisionLabel": "17 January 2005",
    "source": {
      "repository": "https://github.com/LostCityRS/Content",
      "branch": "289",
      "commit": "${content.commit}",
      "engineRepository": "https://github.com/LostCityRS/Engine-TS",
      "engineBranch": "289",
      "engineCommit": "${engine.commit}"
    },
    "evidence": { "source-verified": "...", "derived": "...", "unverified": "..." },
    "limitations": ["..."]
  },
  "records": []
}
\`\`\`

## Evidence labels

- **Source verified** - parsed directly from a pinned revision 289 file.
- **Derived** - computed from verified source, such as a noted-item display label.
- **Runtime tested** - observed on a running server. This repository does not claim this for generated game data.
- **Unverified** - not confirmed. The meta block says explicitly that live rs2b2t behaviour is not verified.

## Record fields

Each record has a \`source\` object with the config file and line where available. Loc and NPC spawns also list the map files that contributed coordinates.

## Limitations

${summary.meta.limitations.map(item => `- ${item}`).join('\n')}
`);

// Sync canonical datasets and AI downloads into the static site.
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const source = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(source, dest);
    else fs.copyFileSync(source, dest);
  }
}
copyDir('data/game', 'docs/public/data/game');
copyDir('data/api', 'docs/public/data/api');
console.log(JSON.stringify({ gameDocs: 11, synced: true }, null, 2));


