---
title: Inventory, equipment and banking
---

# Inventory, equipment and banking

**Source verified:** rs2b0t's `Inventory`, `Equipment`, `Bank` and `Banking` APIs are external package exports. Their docs describe backpack slots, exact-count helpers, bank snapshots, deposit matchers and bank readiness.

## Inventory

```ts
Inventory.items(): InvItem[]
Inventory.first(name): InvItem | null
Inventory.contains(name): boolean
Inventory.count(name): number
Inventory.countById(id): number
Inventory.used(): number
Inventory.free(): number
Inventory.isFull(): boolean
```

`count(name)` sums all matching slots and stacks. `countById(id)` is safer when two different objects share a display name. `free()` is 0 until the pack interface has loaded, so do not treat an early 0 as “full” without checking.

## Item actions

`InvItem.interact(action)` uses a held-item menu label such as `Bury`, `Eat`, `Drop` or `Wield`. `useOn(target)` is “use X with Y”: knife on logs, raw fish on a range, essence on an altar.

Confirm the result with inventory state. For example, dropping reduces `Inventory.used()`; eating reduces the item count.

## Equipment

```ts
Equipment.items()
Equipment.contains(name)
await Equipment.equip(name)
await Equipment.equipById(id)
await Equipment.unequip(name)
```

`equip` and `equipById` act on an item in the backpack. They return after dispatch; verify with `Equipment.contains` if the next step depends on the item being worn.

## Bank readiness

The bank item list arrives after the interface opens. `Bank.loaded()` means “the list is non-empty”, so an empty bank never satisfies it. Use `Bank.ready()` to distinguish an empty snapshot from missing data, or use `Bank.waitReady()`.

After a deposit, `ready()` may already be true from the previous snapshot. Capture `snapshotGeneration()` before the change and wait with `waitSnapshotAfter(generation)`.

## Banking helpers

`Banking.open()` prefers a nearby bank and can use a preset stand. `Banking.bankNearest()` opens a bank, deposits matching items, optionally runs work, and can walk to a return tile.

```ts
await Banking.bankNearest({
    deposit: depositAllExcept(['Bronze axe', 'Tinderbox']),
    returnTo: anchor
});
```

**Source verified:** rs2b0t warns not to hand-roll walk + booth clicks in new scripts; prefer `Banking.open`.

## Evidence boundary

This describes the public API contract and documented upstream behaviour. It does not promise that the live rs2b2t bank UI, item names or bank locations are identical.

## Related

- [Inventory](/api/reference/Inventory)
- [Equipment](/api/reference/Equipment)
- [Bank](/api/reference/Bank)
- [Banking](/api/reference/Banking)
- [Items data](/game/items)
