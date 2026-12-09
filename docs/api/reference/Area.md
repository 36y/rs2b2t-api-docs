---
title: Area
---

# Area

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">4 members</span></div>

A rectangular or circular map area with containment and random-tile helpers.

## Signature

```ts
class Area
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `rectangular` | `static rectangular(a: WorldTile, b: WorldTile): Area;` |  |
| `circular` | `static circular(center: WorldTile, radius: number): Area;` |  |
| `contains` | `abstract contains(tile: WorldTile): boolean;` |  |
| `getRandomTile` | `abstract getRandomTile(): Tile;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[DirectNavigator](/api/reference/DirectNavigator) - [Game](/api/reference/Game) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [NAV_WITH_TELES](/api/reference/NAV_WITH_TELES) - [Reachability](/api/reference/Reachability) - [Tile](/api/reference/Tile) - [Traversal](/api/reference/Traversal)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
