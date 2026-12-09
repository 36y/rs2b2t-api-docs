---
title: Traversal
---

# Traversal

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">8 members</span></div>

Exported by the external `@rs2b0t/api` package. The declaration does not add a longer description, so this page does not invent one.

## Signature

```ts
Traversal: { pureWalk: typeof NAV_PURE_WALK; withTeles: typeof NAV_WITH_TELES; walkTo(dest: WorldTile, opts?: WalkOptions): Promise<boolean>; walkResilient(dest: WorldTile, opts: WalkResilientOptions): Promise<boolean>; preload(): void; remaining(): number; teleportsEnabled(): boolean; requestRepath(reason?: string): void; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `pureWalk` | `pureWalk: typeof NAV_PURE_WALK;` | Same as NAV_PURE_WALK. |
| `withTeles` | `withTeles: typeof NAV_WITH_TELES;` | Same as NAV_WITH_TELES. |
| `walkTo` | `walkTo(dest: WorldTile, opts?: WalkOptions): Promise<boolean>;` | Walk using the collision pack and door/transport graph. Return false on timeout or no path; snap blocked destinations to a reachable tile. |
| `walkResilient` | `walkResilient(dest: WorldTile, opts: WalkResilientOptions): Promise<boolean>;` | Retry walkTo with repathing, a larger search budget and scene walking. Retries forever by default; Stop or a random event can interrupt it. |
| `preload` | `preload(): void;` | Warm the nav worker + collision pack before the first walk. |
| `remaining` | `remaining(): number;` | Path tiles left in the active walk (overlay/progress display). |
| `teleportsEnabled` | `teleportsEnabled(): boolean;` | Teleport planning is enabled by Global navTeleports; routes only use teleports the inventory can pay for. |
| `requestRepath` | `requestRepath(reason?: string): void;` | Ask the active walk to re-plan on its next step instead of waiting for a stall. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Area](/api/reference/Area) - [DirectNavigator](/api/reference/DirectNavigator) - [Game](/api/reference/Game) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [NAV_WITH_TELES](/api/reference/NAV_WITH_TELES) - [Reachability](/api/reference/Reachability) - [Tile](/api/reference/Tile)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
