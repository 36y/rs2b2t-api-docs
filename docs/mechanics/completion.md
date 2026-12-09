---
title: Observable completion
---

# Observable action completion

A script should know when an action actually landed. The safest proof is observable state: an inventory change, an XP change, a tile change, a scene change, a quest status change or a dialogue transition.

## Patterns

### Inventory change

```ts
const before = Inventory.count('Logs');
await tree.interact('Chop down');
const ok = await Execution.delayUntil(() => Inventory.count('Logs') > before, 8000);
```

### Position change

```ts
const before = Game.tile()?.toString();
await Traversal.walkTo(destination, { radius: 2 });
const arrived = await Execution.delayUntil(() => {
    const tile = Game.tile();
    return !!tile && new Tile(tile.x, tile.z, tile.level).distanceTo(destination) <= 2;
}, 5000);
```

### XP change

Subscribe to `skill.xp` or compare `Skills.xp(name)` before and after. XP can be a more reliable proof of gathering or production than an animation.

### Scene / entity change

After a level change, loc queries can be empty for about a tick. Wait and re-query.

## What is not proof

- A `true` return from `interact()`.
- A `true` return from `Game.teleport()`.
- An animation starting.
- A menu opening, unless the menu state itself is what you need.
- A click being dispatched.

## Timeouts

Set a timeout that reflects the action. A short timeout is useful for UI actions; gathering or long walks need more time. On timeout, log the observed state and retry with a backoff rather than spamming the same click.

## Watchdog progress

`Execution.noteProgress()` tells the watchdog about progress that movement and XP cannot see, such as a completed trade. Call it only after the work was observed. Calling it every loop disables stall detection.

## Related

- [Execution](/api/reference/Execution)
- [Game](/api/reference/Game)
- [Inventory](/api/reference/Inventory)
- [Skills](/api/reference/Skills)
- [Ticks and actions](/mechanics/ticks-and-actions)
