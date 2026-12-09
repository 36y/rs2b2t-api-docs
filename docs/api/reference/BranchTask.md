---
title: BranchTask
---

# BranchTask

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">3 members</span></div>

A decision node in a `TreeBot`.

## Signature

```ts
class BranchTask
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `validate` | `abstract validate(): boolean;` |  |
| `success` | `abstract success(): TreeNode;` |  |
| `failure` | `abstract failure(): TreeNode;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[AbstractBot](/api/reference/AbstractBot) - [LeafTask](/api/reference/LeafTask) - [LoopingBot](/api/reference/LoopingBot) - [TaskBot](/api/reference/TaskBot) - [TreeBot](/api/reference/TreeBot)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
