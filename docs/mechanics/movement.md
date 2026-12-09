---
title: Movement, scene readiness and reachability
---

# Movement, scene readiness and reachability

**Source verified:** rs2b0t exposes `Game.sceneReady()`, `Game.sceneState()`, `Traversal`, `DirectNavigator` and `Reachability`. Its docs state that input sent before the scene is ready can be dropped or retried, and that `interact()` sends an action in place without walking to a distant target.

## Scene readiness

```ts
await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
```

`sceneState()` values documented by rs2b0t:

| Value | Meaning |
| ---: | --- |
| 0 | idle/loading |
| 1 | building |
| 2 | ready |

Do not send menu or walk actions before `sceneReady()` is true.

## Walking

`Traversal.walkTo(dest, opts)` uses the collision pack and door/transport graph. It returns false on timeout or no path and can snap a blocked destination to a reachable tile.

`Traversal.walkResilient(dest, opts)` retries walking, repaths and can bridge a baked-walk gap with scene walking. Retries continue forever by default unless `attempts` is set.

`DirectNavigator` is for same-scene clicks only. Prefer `Traversal` for cross-scene or long routes.

```ts
const ok = await Traversal.walkTo(new Tile(3208, 3219, 0), { radius: 2, timeoutMs: 60000 });
```

## Interacting

`interact()` does not path to the target. Walk into reach first:

```ts
if (tree.distance() > 1) {
    await Traversal.walkTo(tree.tile(), { radius: 1, timeoutMs: 15000 });
}
await tree.interact('Chop down');
```

Distances are Chebyshev tiles (`Tile.distanceTo`).

## Reachability probes

`Reachability` performs client-side probes against the loaded scene:

- `canReach(tile)`
- `canStep(from, to)`
- `lineOfSight(from, to, size?)`
- `walkable(tile)`
- `probeable(tile)`
- `routeProbe(me, maxSteps)`
- `arrivalProbe()`

These answer “can the loaded scene reach this tile?”, not “will the server accept this route?”. They are useful for arrival checks and small local decisions.

## Scene changes and queries

**Source verified:** rs2b0t documents that loc query results can be empty for about a tick after changing floors. Wait and re-query after a level change instead of concluding the object does not exist.

## Transport

Normal doors, gates, stairs, ladders, boats and portals are handled by the navigation graph and by ordinary `Loc.interact` actions. `Traversal` is the preferred interface.

**Unverified:** Exact route behaviour on live rs2b2t may differ from a local Lost City server if the live world or navigation data differs.

## Related

- [Traversal](/api/reference/Traversal)
- [Reachability](/api/reference/Reachability)
- [Game](/api/reference/Game)
- [World objects](/game/locs)
- [Transport data](/game/transport)
