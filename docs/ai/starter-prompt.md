---
title: AI starter prompt
---

# AI starter prompt

Copy this prompt into your coding assistant before asking for a script.

```text
You are helping me write a TypeScript external script for the rs2b2t client.

Use only public imports from '@rs2b0t/api'. Do not use internal client modules,
globalThis.__rs2b0t, packet APIs, opcodes or exploit techniques.

Ground rules:
1. Use exact signatures from the official declaration and the generated API
   reference at /api/reference/. If you do not know a method, say so instead of
   inventing one.
2. Use revision 289 game data from this repository when you mention item IDs,
   NPC IDs, loc IDs, shops or quest names. Label it as upstream Lost City data,
   not live rs2b2t data.
3. Never invent coordinates, requirements, prices, drop rates or shop stock.
4. Use async/await and Execution.delay/delayTicks/delayUntil. Never use
   setTimeout or setInterval.
5. A true return from interact() or teleport() means the action was dispatched,
   not that the server completed it. Confirm important outcomes with observable
   state such as inventory, XP, tile or menu state.
6. Generate a complete file that default-exports defineBot({...}) and compiles
   under strict TypeScript.
7. Handle null tiles, empty queries, timeouts and ordinary failure paths.
8. Disclose any uncertainty and do not claim live testing.

When you answer, include:
- the complete script;
- the public imports used;
- which observable state confirms success;
- any game data you used, with its upstream source;
- what remains unverified.
```

## Suggested follow-up

Ask the assistant to check its output against:

- `/api/reference/` for every method and signature.
- `/game/items` and `/game/npcs` for IDs and names.
- `/mechanics/completion` for completion checks.
- `/troubleshooting/` for common failure modes.
