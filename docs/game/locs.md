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

- Content: [LostCityRS/Content@`c315d1929db435f6c764b230bfd332eb85c2e47d`](https://github.com/LostCityRS/Content/tree/c315d1929db435f6c764b230bfd332eb85c2e47d)
- Engine: [LostCityRS/Engine-TS@`c9fa180da55e207f730be45ef4f624f6e5bba1ba`](https://github.com/LostCityRS/Engine-TS/tree/c9fa180da55e207f730be45ef4f624f6e5bba1ba)
- Raw dataset: [`data/game/locs.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/locs.json)
