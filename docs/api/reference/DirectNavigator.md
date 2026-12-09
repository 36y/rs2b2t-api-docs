---
title: DirectNavigator
---

# DirectNavigator

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">2 members</span></div>

Same-scene walking only. Prefer `Traversal` unless you specifically want a
single click within the loaded scene.

## Signature

```ts
DirectNavigator: { walk(dest: WorldTile): boolean | Promise<boolean>; walkTo(dest: WorldTile, radius?: number, timeoutMs?: number): Promise<boolean>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `walk` | `walk(dest: WorldTile): boolean \| Promise<boolean>;` | One same-scene walk click toward the tile (clamped into the scene). |
| `walkTo` | `walkTo(dest: WorldTile, radius?: number, timeoutMs?: number): Promise<boolean>;` | Same-scene walk with stall re-clicking; prefer Traversal.walkTo. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Area](/api/reference/Area) - [Game](/api/reference/Game) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [NAV_WITH_TELES](/api/reference/NAV_WITH_TELES) - [Reachability](/api/reference/Reachability) - [Tile](/api/reference/Tile) - [Traversal](/api/reference/Traversal)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
