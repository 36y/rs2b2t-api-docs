---
title: AcquireTask
---

# AcquireTask

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">3 members</span></div>

Task that acquires the first unmet ItemNeed (shop trip / ground pickup).

## Signature

```ts
class AcquireTask
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `constructor` | `constructor(bot: AbstractBot, needs: ItemNeed[]);` |  |
| `validate` | `validate(): boolean;` |  |
| `execute` | `execute(): Promise<void>;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[hasAll](/api/reference/hasAll) - [held](/api/reference/held)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2ced1337953a1c57fe306d1f531ad6b4941c530c/packages/rs2b0t-api/index.d.ts)
- Commit: `2ced1337953a1c57fe306d1f531ad6b4941c530c`
- ABI boundary: `src/bot/runtime/abi.ts`
