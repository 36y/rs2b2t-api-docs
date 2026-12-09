---
title: Bot lifecycle and first script
---

# Bot lifecycle and first script

## What the client does with your bundle

The client loads the URL you provide, evaluates the bundle, and registers the default export from `defineBot({...})`. If the bundle does not default-export a bot manifest, the script will not appear or start.

## Minimal script

```ts
import { defineBot, Execution, Game, LoopingBot } from '@rs2b0t/api';

class HelloBot extends LoopingBot {
    override async onStart(): Promise<void> {
        await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
        this.log('Hello from my first script');
    }

    async loop(): Promise<number> {
        return 600;
    }
}

export default defineBot({
    name: 'Hello Bot',
    description: 'Logs one line after login.',
    version: '1.0.0',
    create: () => new HelloBot()
});
```

Build it with the official template's `bun run build`, then load `dist/bot.js` in the client.

## Lifecycle

| Hook | When it runs | Use it for |
| --- | --- | --- |
| `onStart()` | Before the first loop | Wait for login/scene, subscribe to events, set up state |
| `loop()` | Repeatedly while running | One unit of work |
| `onStop()` | After clean stop or crash | Cleanup, final stats |
| `onPause()` / `onResume()` | When the runner pauses/resumes | Optional state changes |
| `onPaint(ctx)` | Every client redraw | Overlay HUD |

`onStop` runs on both a clean stop and a crash. Do not rely on it for actions that must never be repeated; make the main logic idempotent.

## Loop cadence

Return `600` for one server tick, `0` for the next frame, or another number of milliseconds. Set `loopDelay` or `loopCadence` when you want one policy for the whole script.

Do not do expensive work every frame if the action can only resolve on a server tick. Gathering, combat and walking normally belong on a tick cadence or on state-change waits.

## First-script checklist

- The bundle default-exports `defineBot`.
- `onStart` waits for `Game.ingame()` and `Game.sceneReady()`.
- `loop` has a clear return value.
- Important actions are confirmed with `Execution.delayUntil`.
- The script does not use `setTimeout`, `setInterval` or internal imports.
- `onStop` produces a useful log line.

## Build and load

Follow [Script development setup](/guide/development-setup). The short version:

```bash
bun install
bun run build
```

Serve `dist/bot.js` over HTTP and load it from the client's script panel. Do not load TypeScript source directly.

## Next

- [Scripting basics](/guide/scripting-basics)
- [Logging bot example](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/logging-bot.ts)
- [Ticks and actions](/mechanics/ticks-and-actions)
