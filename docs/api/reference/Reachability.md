---
title: Reachability
---

# Reachability

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">7 members</span></div>

Client-side reachability probes against the loaded scene.

## Signature

```ts
Reachability: { canReach(dest: WorldTile, opts?: ReachOptions): boolean; canStep(from: WorldTile, to: WorldTile): boolean; lineOfSight(from: WorldTile, to: WorldTile, size?: number): boolean; walkable(dest: WorldTile): boolean; probeable(dest: WorldTile): boolean; routeProbe(me: WorldTile, maxSteps: number): (dest: WorldTile) => boolean; arrivalProbe(): ArrivalProbe; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `canReach` | `canReach(dest: WorldTile, opts?: ReachOptions): boolean;` |  |
| `canStep` | `canStep(from: WorldTile, to: WorldTile): boolean;` |  |
| `lineOfSight` | `lineOfSight(from: WorldTile, to: WorldTile, size?: number): boolean;` |  |
| `walkable` | `walkable(dest: WorldTile): boolean;` |  |
| `probeable` | `probeable(dest: WorldTile): boolean;` |  |
| `routeProbe` | `routeProbe(me: WorldTile, maxSteps: number): (dest: WorldTile) => boolean;` |  |
| `arrivalProbe` | `arrivalProbe(): ArrivalProbe;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Area](/api/reference/Area) - [DirectNavigator](/api/reference/DirectNavigator) - [Game](/api/reference/Game) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [NAV_WITH_TELES](/api/reference/NAV_WITH_TELES) - [Tile](/api/reference/Tile) - [Traversal](/api/reference/Traversal)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
