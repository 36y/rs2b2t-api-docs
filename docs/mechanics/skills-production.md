---
title: Skills, resources and production
---

# Skills, resources and production

**Source verified:** revision 289 Content defines woodcutting and mining rows in public `.dbtable`/`.dbrow` files, and fishing spot behaviour in public RuneScript. The extracted rows are in [Resources](/game/resources).

## Skill state

```ts
Skills.level(name)      // base level
Skills.effective(name)  // boosted/drained level
Skills.xp(name)
```

`Skills.index('woodcutting')` returns the client's skill index or `-1`. Skill names are lowercase in the API.

## Gathering model

**Source verified:** Woodcutting and mining scripts check the player's skill level, require a suitable tool, check backpack space, then roll success. The public tables provide level, XP and product data.

Example source facts from revision 289:

- Normal trees: level 0, 25 player-facing XP (the source table stores 250 internal tenths), product `logs`.
- Mining rows provide `rock_level`, `rock_exp`, `rock_output` and respawn values.

The engine stores XP in tenths and divides by 10 for the player-facing value. The extracted JSON exposes `experience` as player XP and `experienceInternal` as the original source value.

## Tools

The API exports tool catalogs such as `PICKAXES`, `AXES`, `pickaxeReq`, `axeReq`, `bestPickaxe` and `bestAxe`. These are planning helpers built from public data. A tool requirement is not a guarantee that the tool is in your bank or that the live server has the same item IDs.

## Production

Production usually follows one of these flows:

1. Use an item on scenery (`InvItem.useOn(loc)`), then handle a make menu with `ChatDialog.make*`.
2. Use an item on another item (`useOn(item)`).
3. Interact with a production loc and choose a product or quantity.

Confirm production by observing inventory or XP changes, not by assuming a menu click completed.

## Resource locations

The [resources dataset](/game/resources) includes source-derived spawn coordinates for tree and rock tables. Use [loc-locations.json](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/loc-locations.json) for the full interactive loc coordinate index.

Bank proximity is **not** fabricated. Compute it from published bank locations or use the API's public bank catalogs (`BANK_LOCATIONS`, `nearestBank`) at runtime.

## Evidence boundary

The tables are revision 289 upstream data. Live rs2b2t may use different resource placements, rates or requirements.

## Related

- [Skills](/api/reference/Skills)
- [Inventory](/api/reference/Inventory)
- [Resources data](/game/resources)
- [Cooking example](/cookbook/intermediate#production-script)

