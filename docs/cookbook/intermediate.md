---
title: Intermediate examples
---

# Intermediate examples

| Example | Teaches | File |
| --- | --- | --- |
| Banking woodcutter | Bank trip, keep-list, return travel | [banking-woodcutter.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/banking-woodcutter.ts) |
| Banking fisher | Bank when full, keep fishing gear | [banking-fisher.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/banking-fisher.ts) |
| Production script | `useOn`, make menu, observable output | [production-script.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/production-script.ts) |
| Shop purchasing | `Shop.open`, stock check, `buy` | [shop-purchasing.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/shop-purchasing.ts) |
| Equipment management | `Equipment.equip` / `unequip` | [equipment-management.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/equipment-management.ts) |
| Dialogue interaction | Continue pages and choose options | [dialogue-interaction.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/dialogue-interaction.ts) |
| Navigation example | `Traversal.preload` and configurable tile | [navigation.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/navigation.ts) |
| Prayer management | `Prayer.known`, points, set/clear | [prayer-management.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/prayer-management.ts) |
| Paint overlay | Canvas HUD drawing | [paint-overlay.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/intermediate/paint-overlay.ts) |

## Production pattern

<a id="production-script"></a>

```ts
const raw = Inventory.first('Raw trout');
const range = Locs.query().name('Range').within(8).nearest();

if (raw && range) {
    await raw.useOn(range);
    if (await Execution.delayUntil(() => ChatDialog.isMakeMenu(), 3000)) {
        await ChatDialog.make('Trout');
    }
}
```

A make menu can open a tick after the use-on. Wait for `ChatDialog.isMakeMenu()` instead of assuming it is immediately available. Confirm the output with inventory or XP state.

## Banking pattern

```ts
await Banking.bankNearest({
    deposit: depositAllExcept(['Bronze axe', 'Tinderbox']),
    returnTo: anchor
});
```

`Banking.bankNearest` is intentionally high-level. If you need custom bank selection or a different deposit loop, use `Banking.open` plus `Bank` methods directly.

## Next

- [Advanced examples](/cookbook/advanced)
- [Banking mechanics](/mechanics/inventory-banking)
- [Observable completion](/mechanics/completion)
