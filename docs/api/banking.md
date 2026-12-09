# Banking

Official public package: `@rs2b0t/api`. Use `Banking` for routing and bank sessions, and `Bank` for actions once the interface is open.

## Readiness and snapshots

```ts
Bank.isOpen(): boolean
Bank.loaded(): boolean
Bank.ready(): boolean
Bank.waitReady(timeoutMs?, log?): Promise<boolean>
Bank.snapshotReady(): boolean
Bank.snapshotGeneration(): number
Bank.waitSnapshotAfter(generation, timeoutMs?): Promise<boolean>
Bank.items(): BankItemSnapshot[]
Bank.count(name: string): number
Bank.countById(id: number): number
```

`isOpen()` only confirms the interface. `loaded()` is false for an empty bank, so use `ready()` / `waitReady()` when you need a usable snapshot.

## Withdraw and deposit

```ts
Bank.setNoteMode(on: boolean): Promise<void>
Bank.withdraw(name, op?): boolean | Promise<boolean>
Bank.withdrawById(id, op?): boolean | Promise<boolean>
Bank.withdrawX(name, count): Promise<boolean>
Bank.withdrawXById(id, count, landsAsId?): Promise<boolean>
Bank.withdrawLoad(nameOrId): Promise<boolean>
Bank.deposit(name, op?): boolean | Promise<boolean>
Bank.depositXById(id, count): Promise<boolean>
Bank.depositInventory(): Promise<void>
Bank.depositAllMatching(predicate, log?, batchSize?: 1 | 5): Promise<void>
```

The exact-ID variants disambiguate items with shared display names; `landsAsId` handles a noted item arriving in the backpack. Prefer `withdrawOp(item.ops, 'all'|'10'|'5'|'1'|'x'|'any')` rather than guessing menu spellings. Runtime bank rows may include an optional `noted` field that the public `BankItemSnapshot` interface does not declare; portable scripts should ignore it.

## Opening and closing

```ts
Bank.openBooth(stand, boothName, op, log?): Promise<boolean>
Bank.openNearest(boothName, op, log?): Promise<boolean>
Bank.openNearestAccess(access, log?): Promise<boolean>
Bank.close(timeoutMs?): Promise<boolean>
Banking.open(opts?): Promise<boolean>
```

All these methods, including **`Bank.close`**, are declared in the official current external `index.d.ts`; no casts are required. `close()` verifies modal closure so ordinary backpack actions can resume.

```ts
import { Bank, Inventory } from '@rs2b0t/api';

if (Bank.isOpen() && !(await Bank.close())) {
  this.log('Bank did not close');
}
const logs = Inventory.first('Logs');
if (logs) await logs.interact('Use');
```

For complete high-level bank-trip planning, see the official `docs/reference/api-banking.md`. Relevant exported helpers include `depositAllExcept`, `depositMatcher`, `matchesCommonBankLoot`, `shouldBankNow`, and `PERIODIC_BANK_SETTINGS`.

