---
title: GatheringLocation
---

# GatheringLocation

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">9 members</span></div>

Type-only export from the official external declaration. It has no runtime value, so it must be imported with `import type` when used explicitly.

## Declaration

```ts
export interface GatheringLocation { name: string; spot: Tile; bankStand: Tile; verified: boolean; boothName?: string; boothOp?: string; obstacles?: string[]; resources?: readonly string[]; notes?: string; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `name` | `name: string;` |  |
| `spot` | `spot: Tile;` |  |
| `bankStand` | `bankStand: Tile;` |  |
| `verified` | `verified: boolean;` |  |
| `boothName` | `boothName?: string;` |  |
| `boothOp` | `boothOp?: string;` |  |
| `obstacles` | `obstacles?: string[];` |  |
| `resources` | `resources?: readonly string[];` |  |
| `notes` | `notes?: string;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
