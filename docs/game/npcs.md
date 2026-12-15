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

- Content: [LostCityRS/Content@`c315d1929db435f6c764b230bfd332eb85c2e47d`](https://github.com/LostCityRS/Content/tree/c315d1929db435f6c764b230bfd332eb85c2e47d)
- Engine: [LostCityRS/Engine-TS@`c9fa180da55e207f730be45ef4f624f6e5bba1ba`](https://github.com/LostCityRS/Engine-TS/tree/c9fa180da55e207f730be45ef4f624f6e5bba1ba)
- Raw dataset: [`data/game/npcs.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/npcs.json)
