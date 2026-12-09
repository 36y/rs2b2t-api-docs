---
title: Bank
---

# Bank

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">24 members</span></div>

Bank interface access. The item list arrives after the interface opens and updates after deposits; wait before trusting a zero count.

## Signature

```ts
Bank: { isOpen(): boolean; loaded(): boolean; ready(): boolean; waitReady(timeoutMs?: number, log?: (msg: string) => void): Promise<boolean>; snapshotReady(): boolean; snapshotGeneration(): number; waitSnapshotAfter(generation: number, timeoutMs?: number): Promise<boolean>; setNoteMode(on: boolean): Promise<void>; items(): BankItemSnapshot[]; count(name: string): number; countById(id: number): number; withdraw(name: string, op?: string): boolean | Promise<boolean>; withdrawById(id: number, op?: string): boolean | Promise<boolean>; withdrawX(name: string, count: number): Promise<boolean>; withdrawXById(id: number, count: number, landsAsId?: number): Promise<boolean>; withdrawLoad(name: string | number): Promise<boolean>; deposit(name: string, op?: string): boolean | Promise<boolean>; depositXById(id: number, count: number): Promise<boolean>; depositInventory(): Promise<void>; depositAllMatching( match: (name: string, id: number) => boolean, log?: (msg: string) => void, batchSize?: 1 | 5 ): Promise<void>; openBooth( stand: WorldTile, boothName: string, op: string, log?: (msg: string) => void ): Promise<boolean>; openNearest( boothName: string, op: string, log?: (msg: string) => void ): Promise<boolean>; openNearestAccess( access: BankObjectAccess, log?: (msg: string) => void ): Promise<boolean>; close(timeoutMs?: number): Promise<boolean>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `isOpen` | `isOpen(): boolean;` |  |
| `loaded` | `loaded(): boolean;` | True after a nonempty item list arrives. False also describes an empty bank; use ready() to distinguish an empty snapshot from missing data. |
| `ready` | `ready(): boolean;` | True when loaded() or an open bank has a snapshot, including an empty one. |
| `waitReady` | `waitReady(timeoutMs?: number, log?: (msg: string) => void): Promise<boolean>;` | Wait for the bank item snapshot after opening. |
| `snapshotReady` | `snapshotReady(): boolean;` | A bank snapshot has arrived since opening. |
| `snapshotGeneration` | `snapshotGeneration(): number;` | Snapshot counter; pass it to waitSnapshotAfter. |
| `waitSnapshotAfter` | `waitSnapshotAfter(generation: number, timeoutMs?: number): Promise<boolean>;` | Wait for a snapshot newer than generation. |
| `setNoteMode` | `setNoteMode(on: boolean): Promise<void>;` | Toggle note/item withdraw mode (resets to Item when the bank opens). |
| `items` | `items(): BankItemSnapshot[];` |  |
| `count` | `count(name: string): number;` | Exact name match (case-insensitive). |
| `countById` | `countById(id: number): number;` | Count by object id, for stock whose display name is shared. |
| `withdraw` | `withdraw(name: string, op?: string): boolean \| Promise<boolean>;` | Withdraw by context-menu op label (default `'Withdraw-1'`). Prefer `withdrawOp(item.ops, 'all'\|'10'\|'5'\|'1'\|'x'\|'any')` for the label the bank shows. |
| `withdrawById` | `withdrawById(id: number, op?: string): boolean \| Promise<boolean>;` | `withdraw` by object id (default op `'Withdraw-1'`). |
| `withdrawX` | `withdrawX(name: string, count: number): Promise<boolean>;` | Withdraw-X + count dialog for an exact quantity. |
| `withdrawXById` | `withdrawXById(id: number, count: number, landsAsId?: number): Promise<boolean>;` | `withdrawX` by object id; in note mode `landsAsId` names the noted obj the pack receives. |
| `withdrawLoad` | `withdrawLoad(name: string \| number): Promise<boolean>;` | Fill the pack: Withdraw-All when present, otherwise Withdraw-X for free slots. |
| `deposit` | `deposit(name: string, op?: string): boolean \| Promise<boolean>;` |  |
| `depositXById` | `depositXById(id: number, count: number): Promise<boolean>;` |  |
| `depositInventory` | `depositInventory(): Promise<void>;` | Deposit every backpack slot (Deposit-All each). |
| `depositAllMatching` | `depositAllMatching( match: (name: string, id: number) => boolean, log?: (msg: string) => void, batchSize?: 1 \| 5 ): Promise<void>;` | Deposit every side-backpack item for which `match(name, id)` is true. Prefer building matchers with `depositAllExcept` / `depositMatcher`. |
| `openBooth` | `openBooth( stand: WorldTile, boothName: string, op: string, log?: (msg: string) => void ): Promise<boolean>;` | Open a booth near a known stand tile (walk onto the counter if needed). Prefer `Banking.open({ stand, boothName, boothOp })` for script work. |
| `openNearest` | `openNearest( boothName: string, op: string, log?: (msg: string) => void ): Promise<boolean>;` | Open the nearest named bank object already in the loaded scene. |
| `openNearestAccess` | `openNearestAccess( access: BankObjectAccess, log?: (msg: string) => void ): Promise<boolean>;` | Like openNearest, but may open a chest/door first via `access.openFirst`. |
| `close` | `close(timeoutMs?: number): Promise<boolean>;` | Close the bank modal so inventory ops (Wield, Use, Bury, ...) hit the backpack again. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[BANK_LOCATIONS](/api/reference/BANK_LOCATIONS) - [bankDistance](/api/reference/bankDistance) - [Banking](/api/reference/Banking) - [bankUnlocked](/api/reference/bankUnlocked) - [COMMON_BANK_LOOT](/api/reference/COMMON_BANK_LOOT) - [depositAllExcept](/api/reference/depositAllExcept) - [depositMatcher](/api/reference/depositMatcher) - [matchesCommonBankLoot](/api/reference/matchesCommonBankLoot) - [NEARBY_BANK_RADIUS](/api/reference/NEARBY_BANK_RADIUS) - [nearestBank](/api/reference/nearestBank) - [nearestUsableBank](/api/reference/nearestUsableBank) - [parseBankStrategy](/api/reference/parseBankStrategy)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
