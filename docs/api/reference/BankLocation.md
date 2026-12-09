---
title: BankLocation
---

# BankLocation

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">4 members</span></div>

A bank, its stand tile, and how to open it.

## Declaration

```ts
export interface BankLocation { name: string; tile: Tile; requires?: BankRequirement; access?: BankObjectAccess; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `name` | `name: string;` |  |
| `tile` | `tile: Tile;` |  |
| `requires` | `requires?: BankRequirement;` |  |
| `access` | `access?: BankObjectAccess;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
