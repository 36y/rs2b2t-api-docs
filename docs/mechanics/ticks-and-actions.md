---
title: Ticks, frames and actions
---

# Ticks, frames and actions

**Source verified:** rs2b0t's public API documentation describes server ticks as roughly 600 ms and states that `Execution.delayTicks(n)` waits `n` server ticks. `Execution.delay(ms)` waits wall-clock milliseconds. `Game.tick()` returns server ticks observed since the client booted.

## Three different clocks

| Clock | API | Use |
| --- | --- | --- |
| Client frame | `Execution.delayUntil`, `loopCadence: { kind: 'frame' }` | React to a state change quickly. |
| Server tick | `Execution.delayTicks`, `return 600` from `LoopingBot.loop` | Pace actions in game time. |
| Wall clock | `Execution.delay(ms)` | Short UI settle waits only; not game logic. |

Do not use bare `setTimeout`/`setInterval` inside a script. The client's runtime owns waits so Stop can cancel them and the watchdog can see progress.

## Loop cadence

`LoopingBot.loop()` can return a number to choose the next delay:

- `0` — next client frame.
- `600` — next server tick.
- another number — wall-clock milliseconds.

`AbstractBot.loopCadence` can instead be set explicitly to a frame, server-tick or time policy.

## Action dispatch is not completion

Many methods return `boolean | Promise<boolean>`:

- `Npc.interact`, `Loc.interact`, `GroundItem.interact`
- `InvItem.interact`, `InvItem.useOn`
- `Game.setCameraYaw`, `Game.setCombatStyle`, `Game.teleport`
- bank and shop helpers

A `true` value means the client dispatched the action, not that the server completed it. For important actions, wait for observable state:

```ts
const before = Inventory.count('Logs');
await tree.interact('Chop down');
const gotLogs = await Execution.delayUntil(() => Inventory.count('Logs') > before, 8000);
```

Similarly, `Game.teleport('Camelot')` returning true only means the spell click was dispatched. Wait for the expected tile or plane change before assuming arrival.

## Server tick processing

**Derived:** Server-side actions are processed on world cycles. Movement, skilling, combat and interface changes are not guaranteed to resolve within one client frame. A script that clicks every frame without waiting can issue duplicate or ineffective actions.

Use the minimum cadence that works and confirm the result before retrying.

## Related APIs

- [Execution](/api/reference/Execution)
- [LoopingBot](/api/reference/LoopingBot)
- [Game](/api/reference/Game)
- [Observable completion](/mechanics/completion)
