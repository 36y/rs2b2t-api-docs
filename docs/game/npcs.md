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

- Content: [LostCityRS/Content@`a922d4220611f13384058fed2843c512cd06cca1`](https://github.com/LostCityRS/Content/tree/a922d4220611f13384058fed2843c512cd06cca1)
- Engine: [LostCityRS/Engine-TS@`d27dc32057ef024149732132639e6db28ee86f2c`](https://github.com/LostCityRS/Engine-TS/tree/d27dc32057ef024149732132639e6db28ee86f2c)
- Raw dataset: [`data/game/npcs.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/npcs.json)
