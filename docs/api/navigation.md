# Navigation

## World walking

```ts
Traversal.walkTo(dest: WorldTile, opts?): Promise<boolean>
Traversal.walkResilient(dest: WorldTile, opts): Promise<boolean>
Traversal.preload(): void
Traversal.remaining(): number
Traversal.teleportsEnabled(): boolean
Traversal.requestRepath(reason?: string): void
```

All the methods above are declared by the current public package. `walkTo` traverses the collision and transport graph; `walkResilient` adds retries and recovery. Walking can be interrupted by Stop/random events; confirm arrival and do not treat dispatch as proof of destination reached.

## Teleport policies

Both top-level constants and convenience properties are now declared **and actually exported**:

```ts
NAV_PURE_WALK
NAV_WITH_TELES
Traversal.pureWalk
Traversal.withTeles
```

```ts
import { Traversal, NAV_PURE_WALK } from '@rs2b0t/api';

await Traversal.walkTo(dest, { ...NAV_PURE_WALK, radius: 2 });
```

The top-level `NAV_*` names are **no longer declaration-only bugs**.

`requestRepath(reason?)` abandons path stickiness and requests a fresh route. `teleportsEnabled()` reports the current global teleport-planning setting.

## Direct navigation

```ts
DirectNavigator.walk(dest)
DirectNavigator.walkTo(dest, radius?, timeoutMs?)
```

Use `DirectNavigator` for same-scene movement, not as a replacement for the world walker.

## Reachability

`Reachability` is also a public external export. Its loaded-scene probes are documented separately in [Reachability](/api/reachability).

Navigation options and path policies are version-sensitive; consult the official `WalkOptions` declaration for exact supported fields rather than copying internal planner settings.
