---
title: BankItemSnapshot
---

# BankItemSnapshot

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">6 members</span></div>

One row of the open bank.

## Declaration

```ts
export interface BankItemSnapshot { slot: number; id: number; name: string | null; count: number; ops: (string | null)[]; comId: number; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `slot` | `slot: number;` |  |
| `id` | `id: number;` |  |
| `name` | `name: string \| null;` |  |
| `count` | `count: number;` |  |
| `ops` | `ops: (string \| null)[];` |  |
| `comId` | `comId: number;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2ced1337953a1c57fe306d1f531ad6b4941c530c/packages/rs2b0t-api/index.d.ts)
- Commit: `2ced1337953a1c57fe306d1f531ad6b4941c530c`
