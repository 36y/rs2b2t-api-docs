---
title: SettingsStore
---

# SettingsStore

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">8 members</span></div>

Stored script settings with URL overrides and resolved Global settings.

## Signature

```ts
SettingsStore: { saved(name: string, key: string): string | undefined; save(name: string, key: string, rawString: string): void; onChange(listener: (name: string, key: string, value: string) => void): () => void; displayString(name: string, key: string, def: SettingDef): string; resolve(name: string, schema: SettingsSchema): Record<string, unknown>; globalBag(): SettingsBag; isUrlOverride(name: string, key: string): boolean; clear(name: string, key: string): void; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `saved` | `saved(name: string, key: string): string \| undefined;` |  |
| `save` | `save(name: string, key: string, rawString: string): void;` |  |
| `onChange` | `onChange(listener: (name: string, key: string, value: string) => void): () => void;` |  |
| `displayString` | `displayString(name: string, key: string, def: SettingDef): string;` |  |
| `resolve` | `resolve(name: string, schema: SettingsSchema): Record<string, unknown>;` |  |
| `globalBag` | `globalBag(): SettingsBag;` |  |
| `isUrlOverride` | `isUrlOverride(name: string, key: string): boolean;` |  |
| `clear` | `clear(name: string, key: string): void;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[apiVersion](/api/reference/apiVersion) - [defineBot](/api/reference/defineBot) - [events](/api/reference/events) - [registerScript](/api/reference/registerScript)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
