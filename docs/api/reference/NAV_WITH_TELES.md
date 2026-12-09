---
title: NAV_WITH_TELES
---

# NAV_WITH_TELES

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">2 members</span></div>

Enable teleport planning for this walk, overriding Global navTeleports.

## Signature

```ts
NAV_WITH_TELES: { useTeleportCatalog: true; policy: { useTeleports: true }; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `useTeleportCatalog` | `useTeleportCatalog: true;` |  |
| `policy` | `policy: { useTeleports: true };` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Area](/api/reference/Area) - [DirectNavigator](/api/reference/DirectNavigator) - [Game](/api/reference/Game) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [Reachability](/api/reference/Reachability) - [Tile](/api/reference/Tile) - [Traversal](/api/reference/Traversal)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
