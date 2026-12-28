---
title: AbstractBot
---

# AbstractBot

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">18 members</span></div>

Base class for every bot. Usually extended via `LoopingBot`, `TaskBot`, or
`TreeBot`.

## Signature

```ts
class AbstractBot
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `delegated` | `readonly delegated: boolean;` |  |
| `requestFinish` | `requestFinish(reason: string): void;` |  |
| `bindFinish` | `bindFinish(sink: (reason: string) => void): void;` |  |
| `loopDelay` | `loopDelay: number;` | Wall-clock ms between loop() iterations when loop() returns void. |
| `loopCadence` | `loopCadence: LoopCadence \| null;` | When set, overrides the cadence derived from `loopDelay`. |
| `settings` | `readonly settings: SettingsBag;` | Resolved parameters for this run; read e.g. this.settings.bool('x'). |
| `onStart` | `onStart?(): void \| Promise<void>;` |  |
| `onStop` | `onStop?(): void;` | Runs after stop and after a crash; clean up here. |
| `onPause` | `onPause?(): void;` |  |
| `onResume` | `onResume?(): void;` |  |
| `stallDetails` | `stallDetails?(): string;` |  |
| `failureEvidence` | `failureEvidence?(): Record<string, unknown>;` |  |
| `onPaint` | `onPaint?(ctx: CanvasRenderingContext2D): void;` | Draw on the overlay canvas; called every client redraw while running. |
| `recoveryAnchor` | `recoveryAnchor?(): Tile \| null;` | Return the tile recovery should walk back to. Implement this when the script has a working location. |
| `grindTargets` | `grindTargets(): string[];` | NPCs the bot fights intentionally; the random-event guard ignores them. |
| `ignoredRandoms` | `ignoredRandoms(): string[];` | Random events the bot ignores, checked on each detection. Can depend on the current activity. |
| `log` | `log(msg: string): void;` |  |
| `on` | `on<K extends keyof EventMap>(event: K, cb: (payload: EventMap[K]) => void): void;` | Subscribe until stop or crash. Callbacks run mid-frame: set flags or log, then do the work in loop(). Tasks can subscribe through the bot. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[BranchTask](/api/reference/BranchTask) - [LeafTask](/api/reference/LeafTask) - [LoopingBot](/api/reference/LoopingBot) - [TaskBot](/api/reference/TaskBot) - [TreeBot](/api/reference/TreeBot)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2ced1337953a1c57fe306d1f531ad6b4941c530c/packages/rs2b0t-api/index.d.ts)
- Commit: `2ced1337953a1c57fe306d1f531ad6b4941c530c`
- ABI boundary: `src/bot/runtime/abi.ts`
