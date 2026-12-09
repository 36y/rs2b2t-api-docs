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

- Content: [LostCityRS/Content@`88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`](https://github.com/LostCityRS/Content/tree/88f3a11a306f1ab5a6be65f2234a2faecf98b6cc)
- Engine: [LostCityRS/Engine-TS@`ddd01b3f32f0a04a18f05a468da962f57d0a1708`](https://github.com/LostCityRS/Engine-TS/tree/ddd01b3f32f0a04a18f05a468da962f57d0a1708)
- Raw dataset: [`data/game/quests.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/quests.json)
