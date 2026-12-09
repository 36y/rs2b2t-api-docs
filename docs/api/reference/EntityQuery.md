---
title: EntityQuery
---

# EntityQuery

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">12 members</span></div>

Chain filters, then evaluate them against the current scene with nearest(), results(), exists(), etc.

## Signature

```ts
class EntityQuery
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `name` | `name(...names: string[]): this;` | Case-insensitive exact name match against any of the given names. |
| `action` | `action(action: string): this;` | Entity offers this action (case-insensitive). |
| `within` | `within(dist: number): this;` | Within `dist` tiles of the local player. |
| `withinOf` | `withinOf(origin: WorldTile, dist: number): this;` | Within `dist` tiles of an arbitrary tile (a camp pin, booth stand or furnace). |
| `inside` | `inside(area: { minX: number; maxX: number; minZ: number; maxZ: number }): this;` | Within a rectangle (inclusive). |
| `where` | `where(pred: (e: E) => boolean): this;` |  |
| `results` | `results(): E[];` |  |
| `nearest` | `nearest(): E \| null;` |  |
| `nearestPreferLocal` | `nearestPreferLocal(preferRadius: number): E \| null;` | Nearest to the player, considering only results within `preferRadius` when any exist. |
| `first` | `first(): E \| null;` |  |
| `exists` | `exists(): boolean;` |  |
| `count` | `count(): number;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[GroundItem](/api/reference/GroundItem) - [GroundItems](/api/reference/GroundItems) - [Loc](/api/reference/Loc) - [Locs](/api/reference/Locs) - [Npc](/api/reference/Npc) - [Npcs](/api/reference/Npcs) - [Player](/api/reference/Player) - [Players](/api/reference/Players)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
