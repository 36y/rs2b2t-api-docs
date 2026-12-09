---
title: Combat, prayer and dialogue
---

# Combat, prayer and dialogue

**Source verified:** rs2b0t exposes `Npcs`, `Game`, `Special`, `Prayer` and `ChatDialog` as external package exports. Their public documentation describes combat state, auto-retaliate, special energy, prayer points and dialogue/make menus.

## Combat state

Useful reads:

```ts
Game.inCombat()
Game.animating()
Npc.inCombat
Npc.health
Npc.targetsMe()
Player.combatLevel
Game.attackedByPlayer()
```

Useful actions:

```ts
await npc.interact('Attack')
Game.setAutoRetaliate(true)
await Special.arm()
```

`Npc.health` is the client-visible health value for the NPC, not a promise about its exact server-side hitpoints in every case. `interact('Attack')` dispatches an action; confirm the fight with `Game.inCombat` or the NPC's state.

Avoid clicking Attack every frame. Wait for a state change or use a sensible tick cadence.

## Prayer

`Prayer.points()`, `max()`, `full()`, `known(name)`, `available(name)`, `active(name)`, `set(name, on)` and `clear()` are public.

Prayer names are client-visible strings. Check `known(name)` before relying on a name. When points reach zero, `clear()` is the safe cleanup step.

## Dialogue

`ChatDialog` handles ordinary dialogue, option lists and make menus:

```ts
if (ChatDialog.isOpen()) {
    if (ChatDialog.options().length) await ChatDialog.chooseOption('Yes');
    else if (ChatDialog.canContinue()) await ChatDialog.continue();
}
```

For production menus, `isMakeMenu()` and `make(match)` handle the “What would you like to make?” panel. `isMainMakePanel()` and `makeFromPanel()` cover the larger smithing/fletching panel.

`chooseOption()` with no match picks the first option. In a real script, prefer matching the exact option text that represents the outcome you want.

## Evidence boundary

Dialogue option text, prayer names and combat behaviour can differ between the upstream revision and the live server. Treat the public API as the control surface and verify names and outcomes in game.

## Related

- [Npcs](/api/reference/Npcs)
- [Npc](/api/reference/Npc)
- [Prayer](/api/reference/Prayer)
- [ChatDialog](/api/reference/ChatDialog)
- [Combat mechanic sources](https://github.com/LostCityRS/Engine-TS/tree/289)
