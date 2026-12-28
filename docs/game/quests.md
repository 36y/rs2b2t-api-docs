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

- Content: [LostCityRS/Content@`a922d4220611f13384058fed2843c512cd06cca1`](https://github.com/LostCityRS/Content/tree/a922d4220611f13384058fed2843c512cd06cca1)
- Engine: [LostCityRS/Engine-TS@`d27dc32057ef024149732132639e6db28ee86f2c`](https://github.com/LostCityRS/Engine-TS/tree/d27dc32057ef024149732132639e6db28ee86f2c)
- Raw dataset: [`data/game/quests.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/quests.json)
