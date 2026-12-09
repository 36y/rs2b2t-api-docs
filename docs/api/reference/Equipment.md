---
title: Equipment
---

# Equipment

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">5 members</span></div>

Worn equipment.

## Signature

```ts
Equipment: { items(): InvItem[]; contains(name: string): boolean; equip(name: string): Promise<boolean>; equipById(id: number): Promise<boolean>; unequip(name: string): Promise<boolean>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `items` | `items(): InvItem[];` |  |
| `contains` | `contains(name: string): boolean;` |  |
| `equip` | `equip(name: string): Promise<boolean>;` | Wear/wield from the backpack (Wield/Wear/Equip op). |
| `equipById` | `equipById(id: number): Promise<boolean>;` |  |
| `unequip` | `unequip(name: string): Promise<boolean>;` | Remove from a worn slot into the backpack. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Inventory](/api/reference/Inventory) - [InvItem](/api/reference/InvItem) - [Special](/api/reference/Special)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
