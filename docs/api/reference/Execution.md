---
title: Execution
---

# Execution

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">5 members</span></div>

Use these waits in bots: the client settles them each frame and cancels them on Stop. Bare setTimeout calls bypass the runtime and trigger the watchdog.

## Signature

```ts
Execution: { delay(ms: number): Promise<void>; delayTicks(n: number): Promise<void>; delayUntil(cond: () => boolean, timeoutMs?: number): Promise<boolean>; delayUntilTicks(cond: () => boolean, maxTicks: number): Promise<boolean>; noteProgress(): void; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `delay` | `delay(ms: number): Promise<void>;` | Resolve after at least `ms` wall-clock milliseconds. |
| `delayTicks` | `delayTicks(n: number): Promise<void>;` | Resolve after `n` more server ticks (~600ms each). |
| `delayUntil` | `delayUntil(cond: () => boolean, timeoutMs?: number): Promise<boolean>;` | Check cond() each frame; return true when it holds, false after timeoutMs (default 6000). Use Execution waits so Stop can cancel them. |
| `delayUntilTicks` | `delayUntilTicks(cond: () => boolean, maxTicks: number): Promise<boolean>;` | Check cond() each game tick, up to maxTicks. |
| `noteProgress` | `noteProgress(): void;` | Report observed progress that movement and XP cannot show, such as a completed trade. Calling this every loop disables stall detection. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

See the [API reference index](/api/reference/).

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
