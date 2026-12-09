---
title: Prayer
---

# Prayer

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">8 members</span></div>

Prayer points and protection prayers.

## Signature

```ts
Prayer: { points(): number; max(): number; full(): boolean; known(name: string): boolean; available(name: string): boolean; active(name: string): boolean; set(name: string, on: boolean): Promise<boolean>; clear(): Promise<void>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `points` | `points(): number;` |  |
| `max` | `max(): number;` |  |
| `full` | `full(): boolean;` |  |
| `known` | `known(name: string): boolean;` |  |
| `available` | `available(name: string): boolean;` |  |
| `active` | `active(name: string): boolean;` |  |
| `set` | `set(name: string, on: boolean): Promise<boolean>;` |  |
| `clear` | `clear(): Promise<void>;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[ChatDialog](/api/reference/ChatDialog) - [Quests](/api/reference/Quests) - [Shop](/api/reference/Shop) - [Skills](/api/reference/Skills) - [Trade](/api/reference/Trade)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
