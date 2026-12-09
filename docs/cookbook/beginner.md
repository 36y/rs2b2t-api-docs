---
title: Beginner examples
---

# Beginner examples

| Example | Teaches | File |
| --- | --- | --- |
| Minimal logging bot | Lifecycle, ticks, tile reads | [logging-bot.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/logging-bot.ts) |
| Basic woodcutter | Loc queries, walking, inventory confirmation | [basic-woodcutter.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/basic-woodcutter.ts) |
| Basic miner | Mining action, ore names, dropping loot | [basic-miner.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/basic-miner.ts) |
| Basic fisher | NPC fishing spots, action selection | [basic-fisher.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/basic-fisher.ts) |
| Chicken combat | Combat state, ground loot, burying bones | [chicken-combat.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/chicken-combat.ts) |
| Inventory management | Keep-list and safe dropping | [inventory-management.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/inventory-management.ts) |
| Settings example | Manifest schema and `this.settings` | [settings-example.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/settings-example.ts) |
| Event subscription | `this.on(...)` and event payloads | [event-subscription.ts](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/event-subscription.ts) |

## The smallest complete script

```ts
import { defineBot, Execution, Game, LoopingBot } from '@rs2b0t/api';

class LoggingBot extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
    }

    async loop(): Promise<number> {
        const tile = Game.tile();
        if (tile) this.log(`tile ${tile.x},${tile.z},${tile.level}`);
        return 600;
    }
}

export default defineBot({
    name: 'Logging Bot',
    description: 'Logs the player tile once per tick.',
    version: '1.0.0',
    create: () => new LoggingBot()
});
```

## What to notice

- `onStart` waits for the scene.
- `loop` returns `600`, so it runs about once per server tick.
- `Game.tile()` can be `null`; the script checks it.
- There is no internal import, packet call or timer.

## Next

- [Intermediate examples](/cookbook/intermediate)
- [Scripting basics](/guide/scripting-basics)
