---
title: EventMap
---

# EventMap

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">7 members</span></div>

Every event a bot can subscribe to, with its payload.

## Declaration

```ts
export interface EventMap { 'script.finish': { reason: string }; tick: { tick: number }; 'chat.message': ChatLine; 'skill.xp': { skill: number; name: string; xp: number; delta: number }; 'skill.level': { skill: number; name: string; level: number; previous: number }; 'inventory.changed': { slot: number; id: number; name: string | null; count: number; previousId: number; previousCount: number }; 'varp.changed': { index: number; value: number; previous: number }; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `script.finish` | `'script.finish': { reason: string };` |  |
| `tick` | `tick: { tick: number };` |  |
| `chat.message` | `'chat.message': ChatLine;` |  |
| `skill.xp` | `'skill.xp': { skill: number; name: string; xp: number; delta: number };` |  |
| `skill.level` | `'skill.level': { skill: number; name: string; level: number; previous: number };` |  |
| `inventory.changed` | `'inventory.changed': { slot: number; id: number; name: string \| null; count: number; previousId: number; previousCount: number };` |  |
| `varp.changed` | `'varp.changed': { index: number; value: number; previous: number };` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/9db3074085656d6a8e8f280663c4d4fbda39427a/packages/rs2b0t-api/index.d.ts)
- Commit: `9db3074085656d6a8e8f280663c4d4fbda39427a`
