---
title: Quests
---

# Quests

Quest journal names, start hints, skill and quest-point requirements extracted from public journal scripts, and item names mentioned in quest scripts.

<GameDataExplorer dataset="quests" title="Quests" />

## Verification notes

- Quest names are read from `~quest_journal("...")} in the source where present.
- Skill requirements are the `stat_base(skill) >= level` checks found in that quest's scripts.
- Quest-point requirements are the highest `%qp < N` check found.
- Rewards are not reliably machine-readable and are deliberately not invented. `partial: true` marks quests without a journal name.


## Source

- Content: [LostCityRS/Content@`c315d1929db435f6c764b230bfd332eb85c2e47d`](https://github.com/LostCityRS/Content/tree/c315d1929db435f6c764b230bfd332eb85c2e47d)
- Engine: [LostCityRS/Engine-TS@`c9fa180da55e207f730be45ef4f624f6e5bba1ba`](https://github.com/LostCityRS/Engine-TS/tree/c9fa180da55e207f730be45ef4f624f6e5bba1ba)
- Raw dataset: [`data/game/quests.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/quests.json)
