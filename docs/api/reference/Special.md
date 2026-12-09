---
title: Special
---

# Special

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">8 members</span></div>

Weapon special-attack state and controls.
Energy is expressed on the client scale 0–1000 (100 = 10%).

## Signature

```ts
Special: { energy(): number; armed(): boolean; wielded(): string; cost(weaponName: string): number | null; ready(weaponName: string): boolean; barComponent(): number; arm(): Promise<boolean>; disarm(): Promise<boolean>; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `energy` | `energy(): number;` | Current special-attack energy, 0–1000. |
| `armed` | `armed(): boolean;` | Whether a special is armed for the next attack. |
| `wielded` | `wielded(): string;` | Currently wielded weapon name, or '' with no weapon equipped. |
| `cost` | `cost(weaponName: string): number \| null;` | Special energy cost for a supported weapon, or null when unsupported. |
| `ready` | `ready(weaponName: string): boolean;` | Whether current energy is sufficient for this weapon's special. |
| `barComponent` | `barComponent(): number;` | Current weapon's special-bar component, or -1 when unavailable. |
| `arm` | `arm(): Promise<boolean>;` | Arm the current weapon's special attack for the next attack. |
| `disarm` | `disarm(): Promise<boolean>;` |  |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Equipment](/api/reference/Equipment) - [Inventory](/api/reference/Inventory) - [InvItem](/api/reference/InvItem)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
