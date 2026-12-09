---
title: Npc
---

# Npc

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">15 members</span></div>

A non-player character in the loaded scene.

## Signature

```ts
class Npc
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `name` | `readonly name: string \| null;` |  |
| `id` | `readonly id: number;` |  |
| `level` | `readonly level: number;` |  |
| `index` | `readonly index: number;` |  |
| `size` | `readonly size: number;` | Tiles along each side of the footprint; `tile()` is the one under its centre. |
| `inCombat` | `readonly inCombat: boolean;` |  |
| `health` | `readonly health: number;` |  |
| `tile` | `tile(): Tile;` |  |
| `networkTile` | `networkTile(): Tile;` |  |
| `distance` | `distance(): number;` |  |
| `actions` | `actions(): string[];` |  |
| `valid` | `valid(): boolean;` |  |
| `targetsMe` | `targetsMe(): boolean;` | This NPC's combat target is the local player. |
| `targetsAnotherPlayer` | `targetsAnotherPlayer(): boolean;` | This NPC's combat target is another player. |
| `interact` | `interact(action: string): boolean \| Promise<boolean>;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[EntityQuery](/api/reference/EntityQuery) - [GroundItem](/api/reference/GroundItem) - [GroundItems](/api/reference/GroundItems) - [Loc](/api/reference/Loc) - [Locs](/api/reference/Locs) - [Npcs](/api/reference/Npcs) - [Player](/api/reference/Player) - [Players](/api/reference/Players)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
