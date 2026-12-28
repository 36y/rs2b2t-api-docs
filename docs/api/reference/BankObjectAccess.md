---
title: BankObjectAccess
---

# BankObjectAccess

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">3 members</span></div>

Bank booth or chest access; some locations need openFirst.

## Declaration

```ts
export interface BankObjectAccess { name: string; op: string; openFirst?: { name: string; op: string }; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `name` | `name: string;` |  |
| `op` | `op: string;` |  |
| `openFirst` | `openFirst?: { name: string; op: string };` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2ced1337953a1c57fe306d1f531ad6b4941c530c/packages/rs2b0t-api/index.d.ts)
- Commit: `2ced1337953a1c57fe306d1f531ad6b4941c530c`
