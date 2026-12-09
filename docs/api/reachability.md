# Reachability

`Reachability` is a public external export on official rs2b2t main. It provides local collision and route probes, not movement commands.

```ts
export const Reachability: {
    canReach(dest: WorldTile, opts?: ReachOptions): boolean;
    canStep(from: WorldTile, to: WorldTile): boolean;
    lineOfSight(from: WorldTile, to: WorldTile, size?: number): boolean;
    walkable(dest: WorldTile): boolean;
    probeable(dest: WorldTile): boolean;
    routeProbe(me: WorldTile, maxSteps: number): (dest: WorldTile) => boolean;
    arrivalProbe(): ArrivalProbe;
};
```

```ts
import { Game, Reachability } from '@rs2b0t/api';

const me = Game.tile();
if (me && Game.sceneReady()) {
  const reachable = Reachability.canReach(destination);
  const visible = Reachability.lineOfSight(me, destination);
}
```

Use `canStep` for a step between tiles, `walkable` for a tile collision check and `probeable` to check whether a tile can be probed. `routeProbe` returns a reusable destination predicate with a step budget. `arrivalProbe` returns an arrival-check helper. Consult the package declarations for `ReachOptions` and `ArrivalProbe`. Recreate probes when the scene changes. Use [Traversal](/api/navigation) to actually move.
