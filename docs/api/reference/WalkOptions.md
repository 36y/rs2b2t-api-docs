---
title: WalkOptions
---

# WalkOptions

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">8 members</span></div>

Options for a single web-walk.

## Declaration

```ts
export interface WalkOptions { radius?: number; timeoutMs?: number; log?: (msg: string) => void; maxExpansions?: number; policy?: { useTeleports?: boolean; distanceBeforeTeleport?: number; allowTeleportIds?: readonly string[]; useShips?: boolean; useShortcu
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `radius` | `radius?: number;` | Arrive within this many tiles of dest (default 2). |
| `timeoutMs` | `timeoutMs?: number;` |  |
| `log` | `log?: (msg: string) => void;` |  |
| `maxExpansions` | `maxExpansions?: number;` | A* expansion budget override. |
| `policy` | `policy?: { useTeleports?: boolean; distanceBeforeTeleport?: number; allowTeleportIds?: readonly string[]; useShips?: boolean; useShortcuts?: boolean; };` | Path policy (tele toggles, distanceBeforeTeleport, deny lists, ...). |
| `useTeleportCatalog` | `useTeleportCatalog?: boolean;` | Include spell/jewellery tele edges in A*. Default: Global `navTeleports` (off). Explicit true/false overrides; `policy.useTeleports: false` forces off. |
| `bankItemCounts` | `bankItemCounts?: Record<string, number>;` | Optional known bank item counts for the bank planner (tests / when bank is not open). |
| `avoidZones` | `avoidZones?: readonly ( \| string \| { minX: number; maxX: number; minZ: number; maxZ: number; level?: number } )[];` | Areas to avoid, by known ID (e.g. 'white-wolf-mountain') or rectangle. Catalog zones also depend on live player state. Idea credit: |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/9db3074085656d6a8e8f280663c4d4fbda39427a/packages/rs2b0t-api/index.d.ts)
- Commit: `9db3074085656d6a8e8f280663c4d4fbda39427a`
