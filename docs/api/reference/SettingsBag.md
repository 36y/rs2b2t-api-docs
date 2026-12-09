---
title: SettingsBag
---

# SettingsBag

<div class="api-meta"><span class="api-pill">Type-only export</span><span class="api-pill">interface</span><span class="api-pill">6 members</span></div>

Run settings: manifest defaults, panel edits, then ?Script.key=... overrides.

## Declaration

```ts
export interface SettingsBag { bool(key: string, fallback?: boolean): boolean; num(key: string, fallback?: number): number; str(key: string, fallback?: string): string; list(key: string, fallback?: string[]): string[]; tile(key: string, fallback: Tile): Tile; raw(): Record<string, unknown>; }
```

## Fields and members

| Member | Signature | Notes |
| --- | --- | --- |
| `bool` | `bool(key: string, fallback?: boolean): boolean;` |  |
| `num` | `num(key: string, fallback?: number): number;` |  |
| `str` | `str(key: string, fallback?: string): string;` |  |
| `list` | `list(key: string, fallback?: string[]): string[];` |  |
| `tile` | `tile(key: string, fallback: Tile): Tile;` |  |
| `raw` | `raw(): Record<string, unknown>;` |  |

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
