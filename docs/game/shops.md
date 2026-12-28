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

- Content: [LostCityRS/Content@`a922d4220611f13384058fed2843c512cd06cca1`](https://github.com/LostCityRS/Content/tree/a922d4220611f13384058fed2843c512cd06cca1)
- Engine: [LostCityRS/Engine-TS@`d27dc32057ef024149732132639e6db28ee86f2c`](https://github.com/LostCityRS/Engine-TS/tree/d27dc32057ef024149732132639e6db28ee86f2c)
- Raw dataset: [`data/game/shops.json`](https://github.com/36y/rs2b2t-api-docs/blob/main/data/game/shops.json)
