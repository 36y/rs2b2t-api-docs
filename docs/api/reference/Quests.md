---
title: Quests
---

# Quests

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">4 members</span></div>

The quest tab. It's the authoritative source of quest progress; don't
infer it from varps.

## Signature

```ts
Quests: { all(): { name: string; status: QuestStatus }[]; status(name: string): QuestStatus; points(): number; journal(name: string): Promise<string[]>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `all` | `all(): { name: string; status: QuestStatus }[];` | Every quest on the quest tab with its journal-colour status. |
| `status` | `status(name: string): QuestStatus;` |  |
| `points` | `points(): number;` | Quest points shown on the tab. |
| `journal` | `journal(name: string): Promise<string[]>;` | Open the journal and read its lines. Prefer an item or message check when it proves progress. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[ChatDialog](/api/reference/ChatDialog) - [Prayer](/api/reference/Prayer) - [Shop](/api/reference/Shop) - [Skills](/api/reference/Skills) - [Trade](/api/reference/Trade)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
