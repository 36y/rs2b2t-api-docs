---
title: BankRequirement
---

# BankRequirement

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">2 members</span></div>

Bank requirement (skill or quest) for a known bank stand.

## Declaration

```ts
export interface BankRequirement { skill?: { name: string; level: number }; quest?: string; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `skill` | `skill?: { name: string; level: number };` |  |
| `quest` | `quest?: string;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
