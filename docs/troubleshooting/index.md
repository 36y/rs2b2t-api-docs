---
title: Troubleshooting
---

# Troubleshooting

For each problem: start with the smallest diagnostic, then follow the linked API page. Do not fix a scripting problem by adding packet calls or internal imports.

## Script fails to build

**Symptoms:** `bun run build` exits non-zero, or TypeScript reports errors.

- Run `npx tsc --noEmit` in the script project.
- Check that `@rs2b0t/api` is the dependency and the import is exactly `@rs2b0t/api`.
- Check nullable values before property access.
- Make sure the entry file default-exports `defineBot({...})`.
- Reinstall dependencies with `bun install`.

## Script fails to load

- The client loads an ESM bundle, not TypeScript source.
- The URL must serve the built `dist/bot.js`.
- Check the browser console/network panel for a 404, MIME type or parse error.
- The shim throws if `globalThis.__rs2b0t` is missing. That means the bundle was loaded outside the bot client or the ABI is unavailable.

## Incorrect bundle format

Use the official template's build command or an equivalent ESM bundle with `@rs2b0t/api` external. Do not bundle another copy of the API shim. Do not use CommonJS output.

## Missing API imports

Only names exported by `@rs2b0t/api` are public. If a name is missing:

1. Check the [generated API reference](/api/reference/).
2. Check the [ABI audit](/api/generated-audit).
3. If it is ABI-only, it is not a public import. Do not add it to a script.

## TypeScript errors

- `boolean | Promise<boolean>` must be awaited when the method is asynchronous.
- `WorldTile | null` must be checked.
- Event payloads are typed by `EventMap`; use the declared fields.
- Do not use `as any` to work around a signature. Read the exact signature page.

## Bot stands still

- Is `Game.ingame()` and `Game.sceneReady()` true?
- Did `Traversal.walkTo` return false or time out?
- Is the destination blocked or unreachable?
- Is the script returning `0` and spinning without allowing a walk to progress?
- Check `Traversal.remaining()` and use `log` in `walkTo` options.

## NPC or object queries return nothing

- Queries only see the loaded scene.
- Widen `within` and check the exact display name.
- Check `actions()` for the action string.
- After a level change, loc results can be empty for about a tick. Wait and re-query.
- An entity may be present but not interactive; check `actions().length`.

## Scene is not ready

Wait before sending input:

```ts
await Execution.delayUntil(() => Game.ingame() && Game.sceneReady(), 0);
```

Input sent while the scene is building can be dropped or retried.

## Bank opens but its contents are unavailable

- The item list arrives after the interface opens.
- Use `Bank.ready()` or `await Bank.waitReady()`.
- `Bank.loaded()` means “non-empty”; an empty bank never satisfies it.
- After a deposit, capture `snapshotGeneration()` first and use `waitSnapshotAfter()`.

## Interactions dispatch but do not complete

A `true` result means dispatch, not completion. Confirm with observable state:

```ts
const before = Inventory.count('Logs');
await tree.interact('Chop down');
await Execution.delayUntil(() => Inventory.count('Logs') > before, 8000);
```

If the state never changes, check reach, level requirements, tool requirements, inventory space and whether another interface is open.

## Dialogue does not progress

- Check `ChatDialog.isOpen()`.
- If `options().length > 0`, choose an option; `continue()` alone will not progress an option page.
- If `canContinue()` is true, call `continue()`.
- Some dialogues open a shop, make menu or quest journal; detect that state instead of repeatedly clicking.

## Production menus fail

- Use `useOn` with the correct target.
- Wait for `ChatDialog.isMakeMenu()` or `isMainMakePanel()`; the menu is not always immediate.
- Use `makeProducts()` / `mainMakeProducts()` to read exact names.
- Confirm output in inventory or XP.

## Navigation fails

- `Traversal.walkTo` returns false on timeout or no path.
- Use `walkResilient` only when retries are acceptable.
- Prefer `NAV_PURE_WALK` or `NAV_WITH_TELES` explicitly if teleport policy matters.
- Check that the destination is a reachable tile, not a blocked object tile.
- For a single scene click, `DirectNavigator` is the limited alternative.

## Bot stops unexpectedly

- Check the client log and the script's `onStop` output.
- A stop or crash runs `onStop`; release resources there.
- The watchdog may recover or stop a script that looks wedged.
- Do not call `Execution.noteProgress()` unconditionally; it disables stall detection.

## Incorrect loop cadence

- Return `600` for a server tick, `0` for a frame, or a millisecond value.
- Use `loopCadence` for an explicit policy.
- Do not run expensive queries every frame.
- If the script is too slow, move work out of `onPaint` and event callbacks.

## Paint does not display

- Implement `onPaint(ctx)` on the bot.
- Draw something every call; stale canvas contents are not guaranteed.
- Use a readable font and background.
- Do not perform game actions from paint.

## Settings do not persist

- Declare the key in `settingsSchema`.
- Read it with `this.settings.bool/num/str/list/tile`, with a fallback.
- URL overrides may take precedence over panel edits.
- A setting not declared in the schema will not appear in the panel.

## Scripts break after upstream updates

- Check the [API audit](/api/generated-audit) and [coverage](/api/coverage).
- Re-run the repository's `npm run audit:api` and compare.
- Update imports/signatures only after checking the official declaration.
- Pin the client version used for verification.

## Still stuck?

Reduce the script to the smallest loop that logs state. A ten-line diagnostic is easier to fix than a full script.
