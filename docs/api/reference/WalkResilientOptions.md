---
title: WalkResilientOptions
---

# WalkResilientOptions

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">10 members</span></div>

Options for walking with retries and recovery.

## Declaration

```ts
export interface WalkResilientOptions { radius: number; attempts?: number; timeoutMs?: number; sceneRadius?: number; maxBudget?: number;
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `radius` | `radius: number;` | Arrive when within this Chebyshev distance of dest. |
| `attempts` | `attempts?: number;` | Maximum baked-walk attempts; retries forever by default. |
| `timeoutMs` | `timeoutMs?: number;` | Per baked-walk budget (default 90s). |
| `sceneRadius` | `sceneRadius?: number;` | Client-scene-walk arrival radius when bridging a baked gap (default = radius+1). |
| `maxBudget` | `maxBudget?: number;` | Node budget for the larger baked-walk retry (default 1.2M). |
| `log` | `log?: (msg: string) => void;` |  |
| `useTeleportCatalog` | `useTeleportCatalog?: WalkOptions['useTeleportCatalog'];` | Forwarded to WalkExecutor on every baked repath. |
| `policy` | `policy?: WalkOptions['policy'];` |  |
| `bankItemCounts` | `bankItemCounts?: WalkOptions['bankItemCounts'];` |  |
| `avoidZones` | `avoidZones?: WalkOptions['avoidZones'];` | Areas to avoid on each repath, as in WalkOptions.avoidZones. Accepts known IDs or rectangles; catalog zones depend on live player state. |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/9db3074085656d6a8e8f280663c4d4fbda39427a/packages/rs2b0t-api/index.d.ts)
- Commit: `9db3074085656d6a8e8f280663c4d4fbda39427a`
