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

- Content: [LostCityRS/Content@`88f3a11a306f1ab5a6be65f2234a2faecf98b6cc`](https://github.com/LostCityRS/Content/tree/88f3a11a306f1ab5a6be65f2234a2faecf98b6cc)
- Engine: [LostCityRS/Engine-TS@`ddd01b3f32f0a04a18f05a468da962f57d0a1708`](https://github.com/LostCityRS/Engine-TS/tree/ddd01b3f32f0a04a18f05a468da962f57d0a1708)
- Raw dataset: [`data/game/shops.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/shops.json)
