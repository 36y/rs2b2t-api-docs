---
title: LoopCadence
---

# LoopCadence

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">type</span><span class="api-pill">0 members</span></div>

How the runner schedules the next `loop()` after one finishes.

## Declaration

```ts
| { kind: 'frame' } | { kind: 'server-tick'; ticks?: number } | { kind: 'time'; ms: number }
```

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
