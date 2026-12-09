# Game

The official external `Game` API covers local state, camera, combat, spellcasting and scene readiness.

## Local state

```ts
Game.ingame(): boolean
Game.tile(): WorldTile | null
Game.energy(): number
Game.runEnabled(): boolean
Game.weight(): number
Game.inCombat(): boolean
Game.animating(): boolean
Game.tick(): number
Game.myName(): string | null
Game.sceneReady(): boolean
Game.sceneState(): number
```

`sceneState()` is the raw scene-build state (0 idle/loading, 1 building, 2 ready); `sceneReady()` is the safer check before submitting menu or walk actions. Both are **public and declared**, not declaration drift.

## Camera

```ts
Game.cameraYaw(): number
Game.cameraPitch(): number
Game.setCameraYaw(yaw: number): boolean
```

Yaw is on a 0–2047 client scale. Camera changes are client-side.

## Combat

```ts
type MeleeCombatStyle = 'attack' | 'strength' | 'controlled' | 'defence' | 'minimum';

Game.combatMode(): number
Game.combatStyleResolution(style): CombatStyleResolution | null
Game.combatStyleMode(style): number | null
Game.hasCombatStyle(style): boolean
Game.setCombatStyle(style): boolean
Game.setCombatMode(mode: number): boolean
Game.combatStyles(): readonly CombatModeLabel[] | null
Game.autoRetaliateOn(): boolean
Game.setAutoRetaliate(on: boolean): boolean
Game.attackedByPlayer(): boolean
```

The current `minimum` melee-style selector follows the lowest of Attack, Strength and Defence (ties: Attack, then Strength, then Defence), resolving to an offered weapon style if possible. `combatStyles()` reads the weapon interface labels. `setCombatMode()` selects a numeric mode (useful for Ranged).

## Spell dispatch

```ts
Game.openSideTab(tab: number): Promise<boolean>
Game.castOnNpc(spell: string, npc: Npc): Promise<boolean>
Game.castOnLoc(spell: string, loc: Loc): Promise<boolean>
Game.castOnItem(spell: string, item: InvItem): Promise<boolean>
Game.teleport(name: string): Promise<boolean>
```

The targeted methods and teleport helper are declared and exported. Spell clicks generally do not need to switch to the Magic side tab. A successful dispatch does **not** prove the server completed the spell, so confirm the effect.

```ts
if (await Game.teleport('Camelot')) {
  await Execution.delayUntil(() => {
    const tile = Game.tile();
    return tile?.x === 2757 && tile.z === 3478;
  }, 8000);
}
```

See [Weapon special attacks](/api/combat-special) for the separate `Special` object.
