# API Coverage and Compatibility Audit

This audit uses **only the official public** [rs2b2t/rs2b0t main](https://github.com/rs2b2t/rs2b0t/tree/main), at Git tree `2fb49e8a2a6f40878d7d68e4567eab09fe24a640` (9 December 2026).

## How the external API is determined

Cross-check these files in that repository:

1. `src/bot/runtime/abi.ts` — client-installed `globalThis.__rs2b0t` values.
2. `packages/rs2b0t-api/index.js` — runtime exports external scripts receive.
3. `packages/rs2b0t-api/index.d.ts` — external TypeScript contract.
4. Individual `src/bot/api/**` modules and `docs/reference/**` — behaviour and caveats.

A method exported by an implementation file but missing from the external shim is **not automatically public**. In-tree-only classes such as the `Paint` widget toolkit are not external imports.

## Top-level export check

The current `index.js` destructures **184 runtime names** from the installed ABI. A top-level name comparison against the `.d.ts` found **no missing declaration names** for those runtime exports. This is a name-level check, not a claim that all 184 exports were individually exercised or all method signatures are identical.

The public external surface now includes, among others:

| Area | Verified public exports |
| --- | --- |
| Prayer | `Prayer` |
| Combat specials | `Special` |
| Navigation | `Reachability`, `NAV_PURE_WALK`, `NAV_WITH_TELES`, `Traversal`, `DirectNavigator` |
| Settings persistence | `SettingsStore` |
| Banking | `Bank`, `Banking`, bank helpers |
| Game and entities | `Game`, `Inventory`, `Equipment`, `Npcs`, `Players`, `Locs`, `GroundItems`, `EntityQuery` |

See [Prayer](/api/skills), [Reachability](/api/reachability), [SettingsStore](/api/settings), [Weapon specials](/api/combat-special) and the other API pages for examples.

## Earlier audit findings now resolved

The prior audit used commit `56bb1baab48bd77f0d57125a73bb6189f04aae7b`, reporting 50 member differences and two top-level declaration-only constants. Those figures **must not be presented as current**. The official current declarations have since caught up with many runtime features.

The following features are declared and exported on the inspected official `main`:

- `Bank.ready`, `waitReady`, `snapshotGeneration`, `countById`, `withdrawById`, `withdrawXById`, `close`.
- `Game.sceneReady`, `sceneState`, `combatStyles`, `autoRetaliateOn`, `attackedByPlayer`, `setAutoRetaliate`, `castOnLoc`, `castOnItem`.
- `Inventory.countById`, `Inventory.free`, `InvItem.noted`.
- `Npc.id`, `Npc.targetsMe`, `Npc.targetsAnotherPlayer`, `Player.index`, `Player.combatLevel`, `Player.targetsMe`, `EntityQuery.withinOf`, `EntityQuery.nearestPreferLocal`.
- `Shop.buyById`, `Shop.sellAll`, `Trade.removeAll`, `Quests.journal`, `ChatDialog.texts`, `ChatDialog.makeX`, `ChatDialog.makeFromPanelMax`.
- `Traversal.teleportsEnabled`, `Traversal.requestRepath`, `Traversal.pureWalk`, `Traversal.withTeles`, top-level `NAV_PURE_WALK` and `NAV_WITH_TELES`.
- `AbstractBot.loopCadence`, `LoopCadence`, `Execution.noteProgress`, and the extended `SettingDef` presentation fields.

**Important:** This list does not promote source-private members such as `Bank.normalBackpackSnapshot`, `Bank.backpackReady`, `Bank.openNpcAccess`, internal `Paint`, or harness components to public APIs.

## Remaining differences and limitations

### Shop selector callback

Official `Shop.ts` implements `sell(name, count, pick?)` and `sellAll(name, pick?)`, but the public declarations expose only the first two arguments of `sell` and the first argument of `sellAll`. Ordinary calls are fully supported; a selector callback currently needs an intentionally scoped type extension. See [Shops](/api/shops).

### `InvItem.useOn` and ground items

The runtime implementation historically handles a `GroundItem` target, while the current declaration advertises only `InvItem | Loc | Npc`. Treat ground-item targets as an implementation-specific extension rather than a portable type contract.

### Internal and ABI-only modules

`Paint`, `Loadouts`, `questLive`, `EssenceSession`, `PathPublish`, danger-zone helpers and `BUILD_INFO` are not external package exports in the inspected `index.js`. See [Client-ABI-only APIs](/api/client-only).

### Audit scope

This update directly compares the top-level runtime/declaration export lists, checks selected newly documented method signatures against the official `.d.ts` and source implementations, and replaces outdated page classifications. It is **not** a fresh full AST-based comparison of every method, callback signature, and implementation member across all of `src/bot/api/**`; a complete source-level drift count requires rerunning the repository audit scripts on the corresponding checkout.

## Maintenance rule

When a method changes, verify *both* its runtime package export and its declaration before documenting it as a standard `@rs2b0t/api` import. Pin the official public upstream revision used for each audit, and never substitute a private development fork for public API evidence.
