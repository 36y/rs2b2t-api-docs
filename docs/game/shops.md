---
title: Shops
---

# Shops

Shop inventories, stock counts, public prices, restocking flags and their public shopkeeper NPCs.

<GameDataExplorer dataset="shops" title="Shops" />

## Verification notes

- Stock comes from `.inv` configs; prices are the third value of each `stockN=item,count,price` line.
- Shopkeeper names and titles come from NPC params such as `owned_shop`, `shop_title`, `shop_buy_multiplier` and `shop_delta`.
- Prices are source values, not a live price simulation. rs2b2t may override shop behaviour.


## Source

- Content: [LostCityRS/Content@`c315d1929db435f6c764b230bfd332eb85c2e47d`](https://github.com/LostCityRS/Content/tree/c315d1929db435f6c764b230bfd332eb85c2e47d)
- Engine: [LostCityRS/Engine-TS@`c9fa180da55e207f730be45ef4f624f6e5bba1ba`](https://github.com/LostCityRS/Engine-TS/tree/c9fa180da55e207f730be45ef4f624f6e5bba1ba)
- Raw dataset: [`data/game/shops.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/shops.json)
