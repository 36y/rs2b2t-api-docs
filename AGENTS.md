# AGENTS.md

Instructions for coding assistants working in this repository or generating scripts for rs2b2t.

## Ground truth

- Public API: https://github.com/rs2b2t/rs2b0t @ 2fb49e8a2a6f40878d7d68e4567eab09fe24a640.
- Game data: https://github.com/LostCityRS/Content branch 289 @ 88f3a11a306f1ab5a6be65f2234a2faecf98b6cc.
- Engine: https://github.com/LostCityRS/Engine-TS branch 289 @ ddd01b3f32f0a04a18f05a468da962f57d0a1708.
- Evidence boundary: API signatures and game records are source-verified from the pinned public revisions. They are not tested against the live rs2b2t server. Upstream Lost City behaviour can differ from live behaviour.

## Generate scripts safely

Rules for assistants:
- Import only from @rs2b0t/api.
- Use exact signatures from llms-api.txt or /api/reference/. Do not invent methods.
- Use revision 289 data from llms-game.txt or /game/; label it upstream-derived.
- Never invent coordinates, IDs, requirements, prices or stock.
- Use async/await and Execution waits, not setTimeout/setInterval.
- interact()/teleport() returning true means dispatch, not completion. Confirm with observable state.
- Generate complete, buildable scripts with defineBot as the default export.
- Disclose uncertainty and do not claim live testing.
- Never use packet APIs, internal modules, opcodes or exploit techniques.

## Repository layout

- docs/ - VitePress documentation.
- data/api/ - generated API dataset.
- data/game/ - generated revision 289 game datasets.
- examples/ - original type-checked example scripts.
- tools/ - fetch, extraction, generation and validation.
- vendor/rs2b0t-api/ - unmodified official declaration for example type-checking.

## Commands

- npm run upstream:fetch
- npm run extract
- npm run audit:members
- npm run generate
- npm run examples:typecheck
- npm run examples:build
- npm run validate
- npm run docs:build
- npm run regenerate

## Hard exclusions

- Never use or document the InTree Packet API, opcode tables, packet-send helpers or exploit techniques.
- Never use internal modules, harness-only helpers, deployment internals or ABI-only names. Use only names in llms-api.txt or /api/reference/.
- Never add private scripts, private methods, credentials, tokens or account information.
- Never claim live-server testing unless it actually happened.
- Never edit workspace/ (ignored upstream checkouts) and never commit them.
