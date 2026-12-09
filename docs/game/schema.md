---
title: Dataset schema
---

# Dataset schema and provenance

All game datasets use the same envelope:

```json
{
  "meta": {
    "schemaVersion": 1,
    "generatedAt": "...",
    "revision": 289,
    "revisionLabel": "17 January 2005",
    "source": {
      "repository": "https://github.com/LostCityRS/Content",
      "branch": "289",
      "commit": "88f3a11a306f1ab5a6be65f2234a2faecf98b6cc",
      "engineRepository": "https://github.com/LostCityRS/Engine-TS",
      "engineBranch": "289",
      "engineCommit": "ddd01b3f32f0a04a18f05a468da962f57d0a1708"
    },
    "evidence": { "source-verified": "...", "derived": "...", "unverified": "..." },
    "limitations": ["..."]
  },
  "records": []
}
```

## Evidence labels

- **Source verified** - parsed directly from a pinned revision 289 file.
- **Derived** - computed from verified source, such as a noted-item display label.
- **Runtime tested** - observed on a running server. This repository does not claim this for generated game data.
- **Unverified** - not confirmed. The meta block says explicitly that live rs2b2t behaviour is not verified.

## Record fields

Each record has a `source` object with the config file and line where available. Loc and NPC spawns also list the map files that contributed coordinates.

## Limitations

- Interactive loc coordinates are stored compactly in data/game/loc-locations.json. Decorative locs keep a spawn count but omit coordinate arrays to keep the repository and website small.
- Quest requirements are extracted from journal scripts where present. Rewards and some prerequisites are not reliably machine-readable and are marked partial.
- Fishing spot requirements are documented as levels mentioned in spot scripts; they are not individually joined to every spot variant.
- Map coordinates can include quest, minigame or instance map squares outside the ordinary surface world. They are source placements, not proof of reachability or access.
- Conditional access requirements such as quests, keys, tolls and quest-locked areas are not fully modelled in the game datasets. Verify them in game.
