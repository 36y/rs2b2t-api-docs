---
title: TypeScript primer
---

# TypeScript primer for script authors

You do not need to learn all of TypeScript before writing a useful script. This page covers the parts you will use constantly.

## A file is a module

```ts
import { defineBot, Execution, Game, LoopingBot } from '@rs2b0t/api';
```

`import` brings public names from the API package into your file. Never import from `src/` paths, internal modules or `globalThis.__rs2b0t`; those are not the external contract.

## Variables

```ts
const treeName = 'Oak';   // cannot be reassigned
let attempts = 0;         // can be reassigned
attempts = attempts + 1;
```

Use `const` unless the value changes. TypeScript can infer most types:

```ts
const tile = Game.tile();       // WorldTile | null
const level = Skills.level('woodcutting'); // number
```

When a value can be `null`, check it before using it:

```ts
const tile = Game.tile();
if (!tile) return 600;
this.log(`at ${tile.x}, ${tile.z}`);
```

## Functions

```ts
function distance(a: { x: number; z: number }, b: { x: number; z: number }): number {
    return Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z));
}
```

An `async` function returns a Promise. Await it:

```ts
async function greet(): Promise<void> {
    await Execution.delayTicks(1);
}
await greet();
```

## Classes

A bot is a class that extends `LoopingBot`:

```ts
class MyBot extends LoopingBot {
    private count = 0;

    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame(), 0);
    }

    async loop(): Promise<number> {
        this.count++;
        return 600;
    }
}
```

`private` keeps a field inside the class. `override` says the method comes from the base class. `this` refers to the current bot instance.

## Async/await

Async code lets the script wait without blocking the client. Use the API's waits:

```ts
await Execution.delay(200);
await Execution.delayTicks(2);
const ready = await Execution.delayUntil(() => Game.sceneReady(), 5000);
```

Never use bare `setTimeout` or `setInterval` in a script. The runtime cannot cancel them, and the watchdog cannot see them.

## Types you will see

- `WorldTile` — `{ x, z, level }`.
- `Tile` — a class with distance and translation helpers.
- `Npc`, `Loc`, `GroundItem`, `Player` — scene entities.
- `InvItem` — a backpack slot.
- `boolean | Promise<boolean>` — the action was dispatched, or a promise of that. It is not confirmation of server completion.

## Common mistakes

| Mistake | Fix |
| --- | --- |
| Using `await` on a non-async call | Check the signature. Many reads are synchronous. |
| Forgetting `await` on `interact` | Await it, then wait for observable state. |
| Assuming `true` means “done” | Confirm with inventory, XP, tile or menu state. |
| Using `any` to silence an error | Read the signature page and handle `null` properly. |
| Importing internal modules | Use `@rs2b0t/api` only. |

## Next

- [Bot lifecycle](/guide/bot-lifecycle)
- [Scripting basics](/guide/scripting-basics)
- [API reference](/api/reference/)
