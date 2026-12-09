---
title: Tile
---

# Tile

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">9 members</span></div>

A world tile with distance and translation helpers.

## Signature

```ts
class Tile
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `x` | `readonly x: number;` |  |
| `z` | `readonly z: number;` |  |
| `level` | `readonly level: number;` |  |
| `constructor` | `constructor(x: number, z: number, level?: number);` |  |
| `from` | `static from(tile: WorldTile): Tile;` |  |
| `distanceTo` | `distanceTo(other: WorldTile): number;` | Chebyshev distance (game movement metric). |
| `translate` | `translate(dx: number, dz: number): Tile;` |  |
| `equals` | `equals(other: WorldTile): boolean;` |  |
| `toString` | `toString(): string;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Area](/api/reference/Area) - [DirectNavigator](/api/reference/DirectNavigator) - [Game](/api/reference/Game) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [NAV_WITH_TELES](/api/reference/NAV_WITH_TELES) - [Reachability](/api/reference/Reachability) - [Traversal](/api/reference/Traversal)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
