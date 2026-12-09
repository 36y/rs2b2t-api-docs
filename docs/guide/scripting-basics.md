---
title: Scripting basics
---

# Scripting basics: queries, inventory, navigation and banking

## Query NPCs and world objects

Queries are chainable. Terminal methods evaluate them against the current scene.

```ts
const chicken = Npcs.query().name('Chicken').action('Attack').within(10).nearest();
const tree = Locs.query().name('Oak', 'Willow').action('Chop down').within(12).nearest();
const bones = GroundItems.query().name('Bones').within(8).nearest();
```

Useful terminals:

- `results()`
- `nearest()`
- `nearestPreferLocal(radius)`
- `first()`
- `exists()`
- `count()`

Queries return entities from the loaded scene only. A missing result can mean “not loaded”, not “does not exist in the world”.

## Interact

```ts
if (tree) {
    if (tree.distance() > 1) {
        await Traversal.walkTo(tree.tile(), { radius: 1, timeoutMs: 15000 });
    }
    const before = Inventory.count('Logs');
    await tree.interact('Chop down');
    await Execution.delayUntil(() => Inventory.count('Logs') > before, 8000);
}
```

`interact` does not walk for you. Use the exact action string shown by `actions()` or a known label, and confirm the result.

## Inventory and equipment

```ts
const logs = Inventory.first('Logs');
if (logs) await logs.interact('Drop');

if (Inventory.contains('Bronze axe')) {
    await Equipment.equip('Bronze axe');
}
```

Use `Inventory.countById` and `Equipment.equipById` when display names collide.

## Navigation

```ts
Traversal.preload();
const ok = await Traversal.walkTo(new Tile(3208, 3219, 0), {
    radius: 2,
    timeoutMs: 60000,
    log: message => this.log(message)
});
```

Prefer `Traversal` for long routes. `DirectNavigator` is for a single same-scene click. `Reachability` answers local scene probes, not server acceptance.

## Banking

```ts
const opened = await Banking.open({ log: message => this.log(message) });
if (!opened) return;

await Bank.depositAllMatching(depositAllExcept(['Bronze axe', 'Tinderbox']));
await Bank.close();
```

`Banking.bankNearest()` can open, deposit and return to a tile in one call. Use it when that is exactly what you want.

## Read before you write

- [Entities manual page](/api/entities)
- [Inventory manual page](/api/inventory)
- [Banking manual page](/api/banking)
- [Navigation manual page](/api/navigation)
- [Generated API reference](/api/reference/)

## Next

- [Events, settings and paint](/guide/events-settings-paint)
- [Reliable scripts](/guide/reliability)
