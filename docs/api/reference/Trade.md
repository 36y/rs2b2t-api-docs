---
title: Trade
---

# Trade

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">12 members</span></div>

Player-to-player trade screen. Both players must "Trade with" each other,
then both accept the offer screen and the confirm screen.

## Signature

```ts
Trade: { onOfferScreen(): boolean; onConfirmScreen(): boolean; active(): boolean; partner(): string | null; myOffer(): TradeItem[]; theirOffer(): TradeItem[]; request(playerName: string): Promise<boolean>; offerAll( itemName: string, pick?: (i: { count: number; id: number; slot: number }) => boolean ): Promise<boolean>; offer( itemName: string, n: number, pick?: (i: { count: number; id: number; slot: number }) => boolean ): Promise<boolean>; removeAll(): Promise<boolean>; accept(): Promise<boolean>; decline(): Promise<void>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `onOfferScreen` | `onOfferScreen(): boolean;` |  |
| `onConfirmScreen` | `onConfirmScreen(): boolean;` |  |
| `active` | `active(): boolean;` |  |
| `partner` | `partner(): string \| null;` |  |
| `myOffer` | `myOffer(): TradeItem[];` |  |
| `theirOffer` | `theirOffer(): TradeItem[];` |  |
| `request` | `request(playerName: string): Promise<boolean>;` | Send "Trade with" to a nearby player by display name. |
| `offerAll` | `offerAll( itemName: string, pick?: (i: { count: number; id: number; slot: number }) => boolean ): Promise<boolean>;` | Offer-All of `itemName` from the trade side-pack. `pick` chooses among same-name slots (e.g. unnoted vs noted). |
| `offer` | `offer( itemName: string, n: number, pick?: (i: { count: number; id: number; slot: number }) => boolean ): Promise<boolean>;` | Offer `n` via Offer-X + count dialog. |
| `removeAll` | `removeAll(): Promise<boolean>;` | Take everything back off your own side. |
| `accept` | `accept(): Promise<boolean>;` | Accept the current offer or confirm screen. |
| `decline` | `decline(): Promise<void>;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[ChatDialog](/api/reference/ChatDialog) - [Prayer](/api/reference/Prayer) - [Quests](/api/reference/Quests) - [Shop](/api/reference/Shop) - [Skills](/api/reference/Skills)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
