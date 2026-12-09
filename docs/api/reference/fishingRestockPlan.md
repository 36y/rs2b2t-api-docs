---
title: fishingRestockPlan
---

# fishingRestockPlan

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">function</span><span class="api-pill">0 members</span></div>

Exported by the external `@rs2b0t/api` package. The declaration does not add a longer description, so this page does not invent one.

## Signature

```ts
export function fishingRestockPlan( method: Pick<FishingMethod, 'gear'>, invCount: (name: string) => number, bankCount: (name: string) => number ): { name: string; qty: number }[];
```

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[AL_KHARID_BANK](/api/reference/AL_KHARID_BANK) - [ALL_FISHING_GEAR_NAMES](/api/reference/ALL_FISHING_GEAR_NAMES) - [ARDOUGNE_PICKPOCKET_TARGETS](/api/reference/ARDOUGNE_PICKPOCKET_TARGETS) - [DEFAULT_RUNE](/api/reference/DEFAULT_RUNE) - [miningLocationLabel](/api/reference/miningLocationLabel) - [resolveCowLocation](/api/reference/resolveCowLocation) - [resolveFishingLocation](/api/reference/resolveFishingLocation) - [resolveMiningLocation](/api/reference/resolveMiningLocation) - [resolveWoodcuttingLocation](/api/reference/resolveWoodcuttingLocation) - [TOLL_COIN_TARGET](/api/reference/TOLL_COIN_TARGET)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
