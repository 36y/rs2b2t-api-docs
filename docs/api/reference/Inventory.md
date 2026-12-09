---
title: Inventory
---

# Inventory

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">8 members</span></div>

The backpack.

## Signature

```ts
Inventory: { items(): InvItem[]; first(name: string): InvItem | null; contains(name: string): boolean; count(name: string): number; used(): number; isFull(): boolean; countById(id: number): number; free(): number; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `items` | `items(): InvItem[];` |  |
| `first` | `first(name: string): InvItem \| null;` |  |
| `contains` | `contains(name: string): boolean;` |  |
| `count` | `count(name: string): number;` | Total quantity of an item across the backpack (sums stacks + slots). |
| `used` | `used(): number;` | Occupied slots. |
| `isFull` | `isFull(): boolean;` |  |
| `countById` | `countById(id: number): number;` | Total quantity by object id, for items that share a display name. |
| `free` | `free(): number;` | Empty slots; 0 until the pack interface has loaded. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Equipment](/api/reference/Equipment) - [InvItem](/api/reference/InvItem) - [Special](/api/reference/Special)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
