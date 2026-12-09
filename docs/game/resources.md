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

- Content: [LostCityRS/Content@`88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`](https://github.com/LostCityRS/Content/tree/88f3a11a306f1ab5a6be65f2234a2faecf98b6cc)
- Engine: [LostCityRS/Engine-TS@`ddd01b3f32f0a04a18f05a468da962f57d0a1708`](https://github.com/LostCityRS/Engine-TS/tree/ddd01b3f32f0a04a18f05a468da962f57d0a1708)
- Raw dataset: [`data/game/resources.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/resources.json)
