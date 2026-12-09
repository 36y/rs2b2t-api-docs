---
title: Banking
---

# Banking

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">2 members</span></div>

Open and deposit helpers. Prefer Banking.open over manually walking to a booth.

## Signature

```ts
Banking: { open(opts?: OpenBankOpts): Promise<boolean>; bankNearest(opts: { deposit: (name: string) => boolean; commonJunk?: boolean; destination?: BankDestination; returnTo?: WorldTile; boothName?: string; boothOp?: string; afterDeposit?: () => void | Promise<void>; log?: (msg: string) => void; }): Promise<boolean>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `open` | `open(opts?: OpenBankOpts): Promise<boolean>;` | Open a bank, preferring nearby banks by default. The caller handles deposits, withdrawals and the return trip. |
| `bankNearest` | `bankNearest(opts: { deposit: (name: string) => boolean; commonJunk?: boolean; destination?: BankDestination; returnTo?: WorldTile; boothName?: string; boothOp?: string; afterDeposit?: () => void \| Promise<void>; log?: (msg: string) => void; }): Promise<boolean>;` | Open a bank, deposit matching items, run afterDeposit if supplied, then walk to returnTo if supplied. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Bank](/api/reference/Bank) - [BANK_LOCATIONS](/api/reference/BANK_LOCATIONS) - [bankDistance](/api/reference/bankDistance) - [bankUnlocked](/api/reference/bankUnlocked) - [COMMON_BANK_LOOT](/api/reference/COMMON_BANK_LOOT) - [depositAllExcept](/api/reference/depositAllExcept) - [depositMatcher](/api/reference/depositMatcher) - [matchesCommonBankLoot](/api/reference/matchesCommonBankLoot) - [NEARBY_BANK_RADIUS](/api/reference/NEARBY_BANK_RADIUS) - [nearestBank](/api/reference/nearestBank) - [nearestUsableBank](/api/reference/nearestUsableBank) - [parseBankStrategy](/api/reference/parseBankStrategy)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
