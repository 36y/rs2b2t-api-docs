---
title: InvItem
---

# InvItem

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">class</span><span class="api-pill">8 members</span></div>

One backpack slot.

## Signature

```ts
class InvItem
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `name` | `readonly name: string \| null;` |  |
| `id` | `readonly id: number;` |  |
| `slot` | `readonly slot: number;` |  |
| `count` | `readonly count: number;` |  |
| `noted` | `readonly noted: boolean;` |  |
| `actions` | `actions(): string[];` |  |
| `interact` | `interact(action: string): boolean \| Promise<boolean>;` | Held op by name, e.g. item.interact('Bury'). |
| `useOn` | `useOn(target: InvItem \| Loc \| Npc): boolean \| Promise<boolean>;` | Use this item on another item, scenery or an NPC. Returns false for off-scene scenery. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Equipment](/api/reference/Equipment) - [Inventory](/api/reference/Inventory) - [Special](/api/reference/Special)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
