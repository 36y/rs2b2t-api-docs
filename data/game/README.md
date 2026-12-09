# Revision 289 game datasets

These JSON files are generated from the public Lost City Content branch `289` at commit `88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`, using the compatible public Engine-TS branch `289`.

## Rights and attribution

- LostCityRS/Content source code is MIT licensed. Game assets remain the intellectual property of Jagex Ltd and are **not** redistributed here.
- These files contain extracted textual records (IDs, names, actions, statistics, prices, coordinates and quest hints), not models, textures, music or other game assets.
- Keep the source repository, branch, commit and evidence labels when reusing these records.

See `docs/contributing/licensing.md` for the full licensing approach.

## Accuracy boundary

- Records are source verified from the pinned revision or derived from it. Resource experience is player-facing XP; the engine's internal tenths are kept as experienceInternal.
- They are **not** live rs2b2t server data and were not tested against the live game by this repository.
- Map coordinates can include quest, minigame or instance map squares. They are not proof of reachability or access.
- Conditional access requirements such as quests, keys, tolls and quest-locked areas are not fully modelled.

## Reproduction

```bash
npm run upstream:fetch
npm run extract:content
```

