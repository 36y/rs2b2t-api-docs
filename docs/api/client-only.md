# Client ABI vs external package

The installed client object `globalThis.__rs2b0t` contains more than the public `@rs2b0t/api` entry point. An internal source export or ABI property does **not** imply an external import.

Checked against [official rs2b2t/rs2b0t main](https://github.com/rs2b2t/rs2b0t/tree/main), tree `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`.

## Now public external APIs

These were previously listed here incorrectly as ABI-only:

- [`Prayer`](/api/skills) — prayer state and toggles.
- [`Reachability`](/api/reachability) — same-scene reachability predicates.
- [`SettingsStore`](/api/settings) — saved settings, change listeners, resolved Global settings.

All three now appear in `packages/rs2b0t-api/index.js` **and** `index.d.ts`. Import them directly from `@rs2b0t/api`.

## Not exported from `@rs2b0t/api`

The following names are installed on the client ABI (or exist inside its source), but are **not external package exports**:

```ts
questLive
EssenceSession
Loadouts
PathPublish
isNavPathPaintEnabled
KNOWN_DANGER_ZONES
knownDangerZone
knownDangerZoneIds
resolveDangerZones
tileInDangerZones
BUILD_INFO
```

These are **not** recommended `@rs2b0t/api` imports. Use supported higher-level alternatives such as `Traversal` options when possible.

The internal `Paint` HUD toolkit is not an external export either. The external bot API supports `onPaint(ctx)` with standard Canvas 2D drawing; see [Canvas & Overlays](/api/canvas).

Do not publish harness-only helpers or packet plumbing as supported external APIs.
