# Client ABI vs external package

The installed client object `globalThis.__rs2b0t` contains more than the public `@rs2b0t/api` entry point. An internal source export or ABI property does **not** imply an external import.

Checked against [official rs2b2t/rs2b0t main](https://github.com/rs2b2t/rs2b0t/tree/main), tree `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`.

## Public external APIs

Names that appear in both `packages/rs2b0t-api/index.js` and `packages/rs2b0t-api/index.d.ts` are public external APIs. Import them from `@rs2b0t/api`.

Examples of public surfaces include [`Prayer`](/api/reference/Prayer), [`Reachability`](/api/reference/Reachability) and [`SettingsStore`](/api/reference/SettingsStore).

## Not exported from `@rs2b0t/api`

Some client-installed names are harness-only, packet-path, loadout or deployment internals. They are **not** external package exports. Their identifiers are intentionally not republished here; the [coverage audit](/api/coverage) publishes only the count.

These are **not** recommended `@rs2b0t/api` imports. Use supported higher-level alternatives such as `Traversal` options when possible.

The internal `Paint` HUD toolkit is not an external export either. The external bot API supports `onPaint(ctx)` with standard Canvas 2D drawing; see [Canvas & Overlays](/api/canvas).

Do not publish harness-only helpers or packet plumbing as supported external APIs.
