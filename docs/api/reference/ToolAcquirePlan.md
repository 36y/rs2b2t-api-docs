---
title: ToolAcquirePlan
---

# ToolAcquirePlan

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">type</span><span class="api-pill">0 members</span></div>

Type-only export from the official external declaration. It has no runtime value, so it must be imported with `import type` when used explicitly.

## Declaration

```ts
| { kind: 'repair'; brokenName: string; label: 'pickaxe' | 'axe'; vendor: ToolVendor; prefer: string[] } | { kind: 'buy'; name: string; cost: number; qty: number; vendor: ToolVendor; equip: boolean; reason: string } | { kind: 'smith'; name: string; bar: string; smithLevel: number; vendorBank: Tile; anvilStand: Tile; equip: boolean; reason: string }
```

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
