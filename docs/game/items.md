---
title: Items
---

# Items

Item IDs, identifiers, display names, stackability, members status, cost, equipment slots, inventory actions and the public source parameters needed to script item selection. Noted `cert_` variants are linked to their base item.

<GameDataExplorer dataset="items" title="Items" />

## Verification notes

- `nameKind: source` means the name was read directly from a revision 289 `.obj` config.
- `nameKind: derived` means a noted variant has no standalone name config; the base display name plus " (noted)" is a derived label, not a separate source string.
- `partial: true` means the item ID exists in `pack/obj.pack` but no matching `.obj` config was found. Most of these are certified/noted variants.
- Equipment bonuses and requirements are shown as raw source parameters in the JSON. They are not interpreted into a combat formula here.


## Source

- Content: [LostCityRS/Content@`88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`](https://github.com/LostCityRS/Content/tree/88f3a11a306f1ab5a6be65f2234a2faecf98b6cc)
- Engine: [LostCityRS/Engine-TS@`ddd01b3f32f0a04a18f05a468da962f57d0a1708`](https://github.com/LostCityRS/Engine-TS/tree/ddd01b3f32f0a04a18f05a468da962f57d0a1708)
- Raw dataset: [`data/game/items.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/items.json)
