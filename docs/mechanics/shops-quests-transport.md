---
title: Shops, quests and transport
---

# Shops, quests and transport

**Source verified:** rs2b0t exports `Shop`, `Quests`, `Traversal` and related helpers. Revision 289 Content contains public shop inventories, quest journals and transport scenery configs.

## Shops

`Shop.open(npcName)` requires the player to be near the keeper; it does not walk. `Shop.stock()` reads the open shop, and `buy(name, n)` / `sell(name, n)` return the units moved.

Shop data extracted from Content is in [Shops](/game/shops). Prices in that dataset are the public source price fields, not a live price simulation.

Confirm a purchase by checking stock or inventory. A returned count of 0 means no units moved.

## Quests

`Quests.all()` lists quest-tab entries and statuses. `Quests.status(name)` returns `notStarted`, `inProgress`, `complete` or `unknown`. `Quests.journal(name)` opens the journal and reads lines.

**Source verified:** rs2b0t's declaration says the quest tab is the authoritative source of quest progress; do not infer it from varps.

Quest data extracted from Content is in [Quests](/game/quests). Requirements are extracted where the public journal scripts express them. Rewards are not invented.

## Transport

`Traversal.walkTo` and `walkResilient` use the public navigation graph. Doors, gates, stairs, ladders, boats and portals are ordinary transport objects. The extracted [Transport](/game/transport) data lists config-level actions and `next_loc_stage` links.

`next_loc_stage` is a config relationship between object variants. It does not prove that the live server transition is unlocked or available.

## Evidence boundary

Quest state, shop stock and transport access are server state. The public data describes revision 289 upstream content, not the current live rs2b2t world.

## Related

- [Shop](/api/reference/Shop)
- [Quests](/api/reference/Quests)
- [Traversal](/api/reference/Traversal)
- [Shops data](/game/shops)
- [Quests data](/game/quests)
- [Transport data](/game/transport)
