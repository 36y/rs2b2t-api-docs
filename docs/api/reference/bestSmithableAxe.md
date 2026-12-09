---
title: bestSmithableAxe
---

# bestSmithableAxe

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">function</span><span class="api-pill">0 members</span></div>

Exported by the external `@rs2b0t/api` package. The declaration does not add a longer description, so this page does not invent one.

## Signature

```ts
export function bestSmithableAxe( woodcuttingLevel: number, smithingLevel: number, owned: string | null, barCount: (barName: string) => number, hasHammer: boolean ): { name: string; bar: string; smithLevel: number } | null;
```

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[acquireKeepNames](/api/reference/acquireKeepNames) - [AXE_BAR_FOR](/api/reference/AXE_BAR_FOR) - [AXE_SHOP_COSTS](/api/reference/AXE_SHOP_COSTS) - [AXE_SMITH_LEVEL](/api/reference/AXE_SMITH_LEVEL) - [axeReq](/api/reference/axeReq) - [AXES](/api/reference/AXES) - [axeShopOffers](/api/reference/axeShopOffers) - [bankHasBetterGatherTool](/api/reference/bankHasBetterGatherTool) - [bestAffordableShopTier](/api/reference/bestAffordableShopTier) - [bestAxe](/api/reference/bestAxe) - [bestFromTiers](/api/reference/bestFromTiers) - [bestHeldToolNames](/api/reference/bestHeldToolNames)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
