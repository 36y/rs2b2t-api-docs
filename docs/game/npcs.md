---
title: NPCs
---

# NPCs

NPC IDs, identifiers, display names, combat stats, right-click actions, shop ownership, map spawn counts and collected coordinates.

<GameDataExplorer dataset="npcs" title="NPCs" />

## Verification notes

- Combat fields come from the NPC config: `hitpoints`, `attack`, `strength`, `defence`, `magic` and `ranged`.
- `vislevel=hide` is represented as `combatLevel: null`; it is not guessed.
- Spawns are parsed from the `==== NPC ====` section of `maps/*.jm2`.


## Source

- Content: [LostCityRS/Content@`88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`](https://github.com/LostCityRS/Content/tree/88f3a11a306f1ab5a6be65f2234a2faecf98b6cc)
- Engine: [LostCityRS/Engine-TS@`ddd01b3f32f0a04a18f05a468da962f57d0a1708`](https://github.com/LostCityRS/Engine-TS/tree/ddd01b3f32f0a04a18f05a468da962f57d0a1708)
- Raw dataset: [`data/game/npcs.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/npcs.json)
