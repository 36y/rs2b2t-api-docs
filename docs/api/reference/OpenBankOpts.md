---
title: OpenBankOpts
---

# OpenBankOpts

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">8 members</span></div>

Type-only export from the official external declaration. It has no runtime value, so it must be imported with `import type` when used explicitly.

## Declaration

```ts
export interface OpenBankOpts { stand?: WorldTile | null; boothName?: string; boothOp?: string; obstacles?: string[]; destination?: BankDestination; /** Use a nearby bank before walking to the preset stand. Default true
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `stand` | `stand?: WorldTile \| null;` | Bank stand to use when no bank is nearby; see preferNearby. |
| `boothName` | `boothName?: string;` |  |
| `boothOp` | `boothOp?: string;` |  |
| `obstacles` | `obstacles?: string[];` | Obstacles to open on the way, e.g. ['door', 'gate']. Without these, use Traversal.walkResilient. |
| `destination` | `destination?: BankDestination;` | Forced destination when no booth is in scene and `stand` is unset. |
| `preferNearby` | `preferNearby?: boolean;` | Use a nearby bank before walking to the preset stand. Default true. |
| `nearbyRadius` | `nearbyRadius?: number;` | Nearby bank radius. Default . |
| `log` | `log?: (msg: string) => void;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/9db3074085656d6a8e8f280663c4d4fbda39427a/packages/rs2b0t-api/index.d.ts)
- Commit: `9db3074085656d6a8e8f280663c4d4fbda39427a`
