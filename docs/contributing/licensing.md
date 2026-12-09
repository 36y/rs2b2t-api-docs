---
title: Licensing and attribution
---

# Licensing and attribution

## Upstream licences

| Source | Licence | Redistribution notes |
| --- | --- | --- |
| [rs2b2t/rs2b0t](https://github.com/rs2b2t/rs2b0t) | MIT | Public API declaration and documentation may be used with the MIT notice. |
| [LostCityRS/Content](https://github.com/LostCityRS/Content) | MIT for source; assets are Jagex Ltd intellectual property | This repository extracts and republishes **textual data records** (IDs, names, stats, coordinates), not game assets. |
| [LostCityRS/Engine-TS](https://github.com/LostCityRS/Engine-TS) | MIT | Used as a source reference. No engine source is redistributed. |
| [LostCityRS/Server](https://github.com/LostCityRS/Server) | MIT | Launcher verification reference only. |

## What this repository redistributes

- Independently written documentation.
- Extracted factual records from public Content configs and maps (IDs, names, actions, coordinates, stats, shop stock, quest hints).
- An unmodified copy of the public `@rs2b0t/api` declaration and shim under `vendor/rs2b0t-api/`, with its MIT licence, for type-checking examples.
- Original example scripts written for this repository.

## What it does not redistribute

- Complete upstream repositories.
- Game assets (models, textures, sprites, music, maps as binary assets).
- Private scripts, private methods or private optimisation research.
- Packet APIs, opcode tables or exploit material.

## Attribution

If you reuse the extracted datasets or documentation, keep the source URLs, commit SHAs and evidence labels from `sources.lock.json` and the dataset `meta` block.

## Takedown

If an upstream licence or rights holder requires a change, remove the affected generated dataset first and retain the source links and independently written explanation. This repository is designed so the documentation remains useful without a disputed dataset.
