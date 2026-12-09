---
title: events
---

# events

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">2 members</span></div>

Global event bus. Inside a bot prefer `this.on()`, which unsubscribes on stop.

## Signature

```ts
events: { on<K extends keyof EventMap>(event: K, cb: (payload: EventMap[K]) => void): () => void; off<K extends keyof EventMap>(event: K, cb: (payload: EventMap[K]) => void): void; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `on` | `on<K extends keyof EventMap>(event: K, cb: (payload: EventMap[K]) => void): () => void;` | Subscribe; returns the unsubscriber. Inside a bot prefer this.on(). |
| `off` | `off<K extends keyof EventMap>(event: K, cb: (payload: EventMap[K]) => void): void;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[apiVersion](/api/reference/apiVersion) - [defineBot](/api/reference/defineBot) - [registerScript](/api/reference/registerScript) - [SettingsStore](/api/reference/SettingsStore)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
