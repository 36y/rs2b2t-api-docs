---
title: Game Database
---

# Revision 289 game database

This database is extracted from the public Lost City Content repository at revision **289** (17 January 2005), pinned at commit `88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`. The engine used by the Lost City launcher for this revision is Engine-TS branch `289`, pinned at `ddd01b3f32f0a04a18f05a468da962f57d0a1708`.

Everything here is **upstream-derived**. It is not a dump of the live rs2b2t server, and upstream data can differ from the live world. See [provenance and accuracy](/contributing/provenance).

## Counts

| Dataset | Records |
| --- | ---: |
| Items (including noted cert variants) | 4,089 |
| Items with explicit source config | 2,756 |
| NPCs | 1,596 |
| NPC map spawns | 8,141 |
| World objects (locs) | 5,116 |
| Interactive/resource/transport locs | 2,567 |
| All loc map placements | 940,219 |
| Stored interactive loc coordinates | 390,715 |
| Ground-item map spawns | 1,204 |
| Shops | 126 |
| Quests | 69 |
| Resource table rows | 80 |
| Transport locs | 1,143 |
| Interface files | 95 |

## Browse

- [Items](/game/items)
- [NPCs](/game/npcs)
- [World objects](/game/locs)
- [Shops](/game/shops)
- [Quests](/game/quests)
- [Resources](/game/resources)
- [Transport](/game/transport)
- [Ground items and spawns](/game/spawns)
- [Interfaces](/game/interfaces)
- [Dataset schema and limitations](/game/schema)

## Raw data

Machine-readable files live in [`data/game/`](https://github.com/36y/rs2b2t-api-docs/tree/main/data/game). The published site also serves them under `/data/game/` for the searchable tables and for download.

## Important limitation

Coordinates from maps are source-verified placements, but **do not assume the live rs2b2t world has identical spawns, shops or quest state**. Some coordinates are quest/minigame/instance map squares rather than ordinary surface locations. Conditional access such as quests, keys and tolls is not fully modelled. Treat this as a revision 289 reference and verify important facts in game.
