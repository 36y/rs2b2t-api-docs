---
title: Resource locations
---

# Resource locations

Woodcutting tree tables, mining rock tables and fishing spot NPCs from revision 289 content, with levels, XP, products, respawn values and source-derived spawn coordinates.

<GameDataExplorer dataset="resources" title="Resource locations" />

## Verification notes

- Woodcutting and mining rows come from public `.dbtable`/`.dbrow` definitions.
- Fishing entries are fishing-spot NPCs identified by category or fishing actions; they are not a claim that every spot is reachable or active on rs2b2t.
- Spawn coordinates for tree/rock tables are expanded from the loc IDs in the table row.
- `experience` is player-facing XP. The source stores tenths of XP; the original value is kept as `experienceInternal`.
- `nearestBank` is derived from public bank booth/chest spawn coordinates. It is an estimate, not proof that the bank is reachable or unlocked.


## Source

- Content: [LostCityRS/Content@`a922d4220611f13384058fed2843c512cd06cca1`](https://github.com/LostCityRS/Content/tree/a922d4220611f13384058fed2843c512cd06cca1)
- Engine: [LostCityRS/Engine-TS@`d27dc32057ef024149732132639e6db28ee86f2c`](https://github.com/LostCityRS/Engine-TS/tree/d27dc32057ef024149732132639e6db28ee86f2c)
- Raw dataset: [`data/game/resources.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/resources.json)
