---
title: Spawns
---

# Spawns and ground items

Map spawn data is extracted from the `==== NPC ====` and `==== OBJ ====` sections of revision 289 `maps/*.jm2` files.

## Ground items

<GameDataExplorer dataset="ground-items" title="Ground items" />

## NPC spawns

NPC coordinates are included in [`data/game/npcs.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/npcs.json) as `spawns: [[x, z, level], ...]`.

## All loc placements

The complete loc placement count is 940,219. Coordinates for interactive/resource/transport locs are stored in [`data/game/loc-locations.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/loc-locations.json). Decorative locs keep `spawnCount` only.

## Source

- [LostCityRS/Content@`88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`](https://github.com/LostCityRS/Content/tree/88f3a11a306f1ab5a6be65f2234a2faecf98b6cc)
