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

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/9db3074085656d6a8e8f280663c4d4fbda39427a/packages/rs2b0t-api/index.d.ts)
- Commit: `9db3074085656d6a8e8f280663c4d4fbda39427a`
