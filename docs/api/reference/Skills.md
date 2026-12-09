---
title: Skills
---

# Skills

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">5 members</span></div>

Skill levels and experience.

## Signature

```ts
Skills: { index(name: string): number; level(name: string): number; effective(name: string): number; xp(name: string): number; hpFraction(): number; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `index` | `index(name: string): number;` | Skill index by lowercase name ('woodcutting', ...), -1 if unknown. |
| `level` | `level(name: string): number;` | Base (unboosted) level. |
| `effective` | `effective(name: string): number;` | Current (boosted/drained) level. |
| `xp` | `xp(name: string): number;` |  |
| `hpFraction` | `hpFraction(): number;` | Effective/base hitpoints, 1 while the stat isn't readable yet. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[ChatDialog](/api/reference/ChatDialog) - [Prayer](/api/reference/Prayer) - [Quests](/api/reference/Quests) - [Shop](/api/reference/Shop) - [Trade](/api/reference/Trade)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
