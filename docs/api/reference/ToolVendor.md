---
title: ToolVendor
---

# ToolVendor

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">6 members</span></div>

Type-only export from the official external declaration. It has no runtime value, so it must be imported with `import type` when used explicitly.

## Declaration

```ts
export interface ToolVendor { keeper: string; stand: Tile; bankStand: Tile; hopFrom?: Tile; hopLoc?: string; hopAction?: string; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `keeper` | `keeper: string;` |  |
| `stand` | `stand: Tile;` |  |
| `bankStand` | `bankStand: Tile;` |  |
| `hopFrom` | `hopFrom?: Tile;` |  |
| `hopLoc` | `hopLoc?: string;` |  |
| `hopAction` | `hopAction?: string;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
