---
title: ArrivalProbe
---

# ArrivalProbe

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">4 members</span></div>

Same-scene reachability predicates used by the walker.

## Declaration

```ts
export interface ArrivalProbe { canReach(tile: WorldTile): boolean; walkable(tile: WorldTile): boolean; canReachAdjacent(tile: WorldTile): boolean; probeable(tile: WorldTile): boolean; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `canReach` | `canReach(tile: WorldTile): boolean;` |  |
| `walkable` | `walkable(tile: WorldTile): boolean;` |  |
| `canReachAdjacent` | `canReachAdjacent(tile: WorldTile): boolean;` |  |
| `probeable` | `probeable(tile: WorldTile): boolean;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
