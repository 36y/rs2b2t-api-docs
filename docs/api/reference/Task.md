---
title: Task
---

# Task

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">3 members</span></div>

A TaskBot task: validate() decides when execute() runs.

## Declaration

```ts
export interface Task { readonly label?: string; validate(): boolean | Promise<boolean>; execute(): void | Promise<void>; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `label` | `readonly label?: string;` |  |
| `validate` | `validate(): boolean \| Promise<boolean>;` |  |
| `execute` | `execute(): void \| Promise<void>;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
