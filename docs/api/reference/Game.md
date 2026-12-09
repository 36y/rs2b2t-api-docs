---
title: Game
---

# Game

<div class="api-meta"><span class="api-pill">Public external API</span><span class="api-pill">const</span><span class="api-pill">30 members</span></div>

Local player and world state: position, energy, combat, animation, ticks.

## Signature

```ts
Game: { ingame(): boolean; tile(): WorldTile | null; energy(): number; cameraYaw(): number; cameraPitch(): number; setCameraYaw(yaw: number): boolean; runEnabled(): boolean; weight(): number; inCombat(): boolean; animating(): boolean; tick(): number; combatMode(): number; combatStyleResolution(style: MeleeCombatStyle): CombatStyleResolution | null; combatStyleMode(style: MeleeCombatStyle): number | null; hasCombatStyle(style: MeleeCombatStyle): boolean; setCombatStyle(style: MeleeCombatStyle): boolean; setCombatStyle(mode: number): boolean; setCombatMode(mode: number): boolean; myName(): string | null; openSideTab(tab: number): Promise<boolean>; castOnNpc(spell: string, npc: Npc): Promise<boolean>; teleport(name: string): Promise<boolean>; castOnLoc(spell: string, loc: Loc): Promise<boolean>; castOnItem(spell: string, item: InvItem): Promise<boolean>; sceneReady(): boolean; sceneState(): number; combatStyles(): readonly CombatModeLabel[] | null; autoRetaliateOn(): boolean; setAutoRetaliate(on: boolean): boolean; attackedByPlayer(): boolean; }
```

## Members

| Member | Signature | Notes |
| --- | --- | --- |
| `ingame` | `ingame(): boolean;` |  |
| `tile` | `tile(): WorldTile \| null;` | Local player's world tile, or null before login/scene load. |
| `energy` | `energy(): number;` |  |
| `cameraYaw` | `cameraYaw(): number;` | Orbit camera yaw 0-2047 (client-only). |
| `cameraPitch` | `cameraPitch(): number;` | Orbit camera pitch 128-383 (client-only). |
| `setCameraYaw` | `setCameraYaw(yaw: number): boolean;` | Set camera yaw (0-2047, client only). For walking, prefer Global.navCameraFollow. |
| `runEnabled` | `runEnabled(): boolean;` | The run toggle is on. |
| `weight` | `weight(): number;` |  |
| `inCombat` | `inCombat(): boolean;` | Local player in combat (health bar showing). |
| `animating` | `animating(): boolean;` | Local player is playing a non-idle animation. |
| `tick` | `tick(): number;` | Server ticks observed since the client booted. |
| `combatMode` | `combatMode(): number;` | Current com_mode varp (combat style index). |
| `combatStyleResolution` | `combatStyleResolution(style: MeleeCombatStyle): CombatStyleResolution \| null;` | Resolve from interface labels; fall back to the last defensive button if unavailable. |
| `combatStyleMode` | `combatStyleMode(style: MeleeCombatStyle): number \| null;` |  |
| `hasCombatStyle` | `hasCombatStyle(style: MeleeCombatStyle): boolean;` |  |
| `setCombatStyle` | `setCombatStyle(style: MeleeCombatStyle): boolean;` |  |
| `setCombatStyle` | `setCombatStyle(mode: number): boolean;` |  |
| `setCombatMode` | `setCombatMode(mode: number): boolean;` | Set the combat-tab mode by number, usually for ranged styles. |
| `myName` | `myName(): string \| null;` | Local player's display name, or null before login. |
| `openSideTab` | `openSideTab(tab: number): Promise<boolean>;` |  |
| `castOnNpc` | `castOnNpc(spell: string, npc: Npc): Promise<boolean>;` |  |
| `teleport` | `teleport(name: string): Promise<boolean>;` | Cast a standard teleport by destination name, using the loaded button or its 2004 component ID. Does not switch tabs; success means dispatched, so check arrival. |
| `castOnLoc` | `castOnLoc(spell: string, loc: Loc): Promise<boolean>;` | Cast a targeted spell at a piece of scenery. |
| `castOnItem` | `castOnItem(spell: string, item: InvItem): Promise<boolean>;` | Cast on an inventory item, using the TGT_HELD action required by Superheat Item. |
| `sceneReady` | `sceneReady(): boolean;` | The scene accepts input. Before this, menu and walk packets may be dropped or retried. |
| `sceneState` | `sceneState(): number;` | Raw client scene build state: 0 idle/loading, 1 building, 2 ready. |
| `combatStyles` | `combatStyles(): readonly CombatModeLabel[] \| null;` | Every combat mode the equipped weapon offers, with its interface label; null before the tab loads. |
| `autoRetaliateOn` | `autoRetaliateOn(): boolean;` |  |
| `setAutoRetaliate` | `setAutoRetaliate(on: boolean): boolean;` | Toggle auto-retaliate; true means the click was dispatched. |
| `attackedByPlayer` | `attackedByPlayer(): boolean;` | The local player's combat target is another player. |

## Behaviour and status

- **Source status:** source verified from the declaration and runtime export at the pinned commit.
- **Live-server status:** not tested against the live rs2b2t server by this repository. Upstream-derived behaviour is not proof of live-server behaviour.
- **Action dispatch:** methods that return `boolean | Promise<boolean>` report dispatch, not confirmed server completion. Confirm important outcomes with `Execution.delayUntil*` against observable game state.
- **Async rule:** await asynchronous methods and use `Execution` waits. Do not use bare timers inside scripts.

## Related

[Area](/api/reference/Area) - [DirectNavigator](/api/reference/DirectNavigator) - [NAV_PURE_WALK](/api/reference/NAV_PURE_WALK) - [NAV_WITH_TELES](/api/reference/NAV_WITH_TELES) - [Reachability](/api/reference/Reachability) - [Tile](/api/reference/Tile) - [Traversal](/api/reference/Traversal)

## Source

- Declaration: [`packages/rs2b0t-api/index.d.ts`](https://github.com/rs2b2t/rs2b0t/blob/2fb49e8a2a6f40878d7d68e4567eab09fe24a640/packages/rs2b0t-api/index.d.ts)
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- ABI boundary: `src/bot/runtime/abi.ts`
