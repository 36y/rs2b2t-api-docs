---
title: Interfaces
---

# Interfaces

Revision 289 Content includes public interface definition files under `scripts/**/*.if`. The extractor records the file path and named components only. It does not publish packet handling, interface addresses used for manipulation, or exploit techniques.

Raw dataset: [`data/game/interfaces.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/interfaces.json)

## Why this is deliberately limited

Normal external scripts should use the public APIs instead of driving interfaces by component ID:

- `ChatDialog` for dialogue and make menus.
- `Shop` for shops.
- `Bank` and `Banking` for banking.
- `Trade` for player trade.
- `Quests` for the quest tab.
- `onPaint(ctx)` for overlays.

Interface component IDs are implementation details. They are not documented as stable external API, and using them to bypass normal game flow is out of scope.
