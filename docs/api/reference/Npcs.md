---
title: Npcs
---

# Npcs

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">3 members</span></div>

NPC queries.

## Signature

```ts
Npcs: { query(): EntityQuery<Npc>; all(): Npc[]; nearest(count?: number): Npc[]; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `query` | `query(): EntityQuery<Npc>;` |  |
| `all` | `all(): Npc[];` |  |
| `nearest` | `nearest(count?: number): Npc[];` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[EntityQuery](/api/reference/EntityQuery) - [GroundItem](/api/reference/GroundItem) - [GroundItems](/api/reference/GroundItems) - [Loc](/api/reference/Loc) - [Locs](/api/reference/Locs) - [Npc](/api/reference/Npc) - [Player](/api/reference/Player) - [Players](/api/reference/Players)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
