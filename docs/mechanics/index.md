---
title: Game mechanics
---

# Game mechanics for external scripts

This section explains ordinary revision 289 gameplay mechanics that matter when writing external scripts. It is grounded in the public Lost City Engine-TS and Content sources and the public rs2b0t client/API documentation.

It deliberately does **not** document vulnerabilities, packet manipulation, action-spam techniques or private optimisations.

## Evidence labels

Each mechanics page uses these labels:

- **Source verified** — stated by, or directly readable from, the pinned public source.
- **Derived** — a reasonable conclusion from the source, but not a direct statement.
- **Unverified** — not confirmed for the live rs2b2t server.

Upstream Lost City behaviour is not automatically identical to live rs2b2t behaviour. When a script depends on exact timing, prices, spawns or quest state, verify it in game.

## Pages

- [Ticks, frames and actions](/mechanics/ticks-and-actions)
- [Movement, scene readiness and reachability](/mechanics/movement)
- [Inventory, equipment and banking](/mechanics/inventory-banking)
- [Skills, resources and production](/mechanics/skills-production)
- [Combat, prayer and dialogue](/mechanics/combat-prayer-dialogue)
- [Shops, quests and transport](/mechanics/shops-quests-transport)
- [Observable action completion](/mechanics/completion)

## Source anchor

- Engine: [LostCityRS/Engine-TS branch 289](https://github.com/LostCityRS/Engine-TS/tree/289)
- Content: [LostCityRS/Content branch 289](https://github.com/LostCityRS/Content/tree/289)
- Client API docs: [rs2b2t/rs2b0t docs/reference](https://github.com/rs2b2t/rs2b0t/tree/main/docs/reference)
