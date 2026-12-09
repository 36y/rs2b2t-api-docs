---
title: LoopingBot
---

# LoopingBot

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">1 members</span></div>

Implement loop() to run work repeatedly.

## Signature

```ts
class LoopingBot
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `loop` | `abstract loop(): number \| void \| Promise<number \| void>;` | Return a number to override loopDelay for the next iteration. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[AbstractBot](/api/reference/AbstractBot) - [BranchTask](/api/reference/BranchTask) - [LeafTask](/api/reference/LeafTask) - [TaskBot](/api/reference/TaskBot) - [TreeBot](/api/reference/TreeBot)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
