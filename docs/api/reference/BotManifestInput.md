---
title: BotManifestInput
---

# BotManifestInput

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">7 members</span></div>

Script name, description, category, tags and parameter schema.

## Declaration

```ts
export interface BotManifestInput { name: string; description?: string; version?: string; category?: string; tags?: string[]; settingsSchema?: SettingsSchema; create(): AbstractBot; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `name` | `name: string;` |  |
| `description` | `description?: string;` |  |
| `version` | `version?: string;` |  |
| `category` | `category?: string;` | Library category, e.g. "Mining"; defaults to "Other". |
| `tags` | `tags?: string[];` | Free-form labels for search/filtering in the library (e.g. "f2p"). |
| `settingsSchema` | `settingsSchema?: SettingsSchema;` |  |
| `create` | `create(): AbstractBot;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
