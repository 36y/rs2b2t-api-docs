---
title: World objects
---

# World objects

Scenery IDs, names, actions, categories, size, spawn counts and transport relationships. Interactive loc coordinates are stored compactly and loaded on demand.

<GameDataExplorer dataset="locs" title="World objects" />

## Coordinates

Use the **Show** button in the Coords column. Coordinates are stored in [`data/game/loc-locations.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/loc-locations.json) as `id -> "x,z,level;..."`.

Decorative locs keep a `spawnCount` but do not store coordinate arrays. This keeps the repository usable while still indexing all 940,219 source placements.

## Verification notes

- `transport: true` marks doors, gates, stairs, ladders, boats, portals, manholes and similar traversal objects.
- `nextStage` is the public `next_loc_stage` parameter where present. It describes a config relationship, not a guaranteed live-server transition.


## Source

- Content: [LostCityRS/Content@`88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`](https://github.com/LostCityRS/Content/tree/88f3a11a306f1ab5a6be65f2234a2faecf98b6cc)
- Engine: [LostCityRS/Engine-TS@`ddd01b3f32f0a04a18f05a468da962f57d0a1708`](https://github.com/LostCityRS/Engine-TS/tree/ddd01b3f32f0a04a18f05a468da962f57d0a1708)
- Raw dataset: [`data/game/locs.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/locs.json)
