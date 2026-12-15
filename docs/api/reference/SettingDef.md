---
title: SettingDef
---

# SettingDef

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">16 members</span></div>

One declared parameter: its type, default, and presentation.

## Declaration

```ts
export interface SettingDef { type: SettingType; default: unknown; label?: string; min?: number; max?: number; step?: number; help?: string; options?: string[]; optionLabels?: Record<string, string>; selectionMode?: 'includeExclude'; optionStatuses?: () => Record<string, 'complete' | 'incomplete' | 'unknown'>; group?: string; showIf?: { key: string; anyOf: string[] }; color?: boolean; optionsFrom?: 'loadouts' | 'priceBooks'; csvTogg
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `type` | `type: SettingType;` |  |
| `default` | `default: unknown;` |  |
| `label` | `label?: string;` |  |
| `min` | `min?: number;` |  |
| `max` | `max?: number;` |  |
| `step` | `step?: number;` |  |
| `help` | `help?: string;` |  |
| `options` | `options?: string[];` |  |
| `optionLabels` | `optionLabels?: Record<string, string>;` |  |
| `selectionMode` | `selectionMode?: 'includeExclude';` |  |
| `optionStatuses` | `optionStatuses?: () => Record<string, 'complete' \| 'incomplete' \| 'unknown'>;` |  |
| `group` | `group?: string;` |  |
| `showIf` | `showIf?: { key: string; anyOf: string[] };` |  |
| `color` | `color?: boolean;` |  |
| `optionsFrom` | `optionsFrom?: 'loadouts' \| 'priceBooks';` |  |
| `csvToggle` | `csvToggle?: string;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/9db3074085656d6a8e8f280663c4d4fbda39427a/packages/rs2b0t-api/index.d.ts)
- Commit: `9db3074085656d6a8e8f280663c4d4fbda39427a`
