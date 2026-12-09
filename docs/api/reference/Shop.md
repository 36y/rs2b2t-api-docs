---
title: Shop
---

# Shop

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">8 members</span></div>

A shop interface. Nothing here walks; be near the keeper first.

## Signature

```ts
Shop: { isOpen(): boolean; open(npcName: string): Promise<boolean>; stock(): { name: string; count: number; slot: number }[]; buy(name: string, n: number): Promise<number>; buyById(id: number, n: number): Promise<number>; sell(name: string, n: number): Promise<number>; sellAll(name: string): Promise<number>; close(): Promise<void>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `isOpen` | `isOpen(): boolean;` |  |
| `open` | `open(npcName: string): Promise<boolean>;` | Trade with npcName; the caller must walk to the keeper first. |
| `stock` | `stock(): { name: string; count: number; slot: number }[];` | The shop-side stock rows of the open shop. |
| `buy` | `buy(name: string, n: number): Promise<number>;` | Buy up to `n` of `name`; resolves the units bought. |
| `buyById` | `buyById(id: number, n: number): Promise<number>;` | `buy` by exact object id, for stock whose display name is shared. |
| `sell` | `sell(name: string, n: number): Promise<number>;` | Sell up to `n` of `name`; resolves the units sold. |
| `sellAll` | `sellAll(name: string): Promise<number>;` | Sell every one of `name` the pack holds, ten to a click; resolves the units sold. |
| `close` | `close(): Promise<void>;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[ChatDialog](/api/reference/ChatDialog) - [Prayer](/api/reference/Prayer) - [Quests](/api/reference/Quests) - [Skills](/api/reference/Skills) - [Trade](/api/reference/Trade)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
