# rs2b2t Developer Hub

Source-grounded, revision 289 external scripting knowledge base for rs2b2t.

Published site: https://36y.github.io/rs2b2t-api-docs/

## What is here

- A complete external `@rs2b0t/api` reference generated from the official declaration.
- A searchable revision 289 game database: items, NPCs, world objects, shops, quests, resources and transport.
- Source-grounded game mechanics pages.
- A beginner-to-advanced learning path and an original, type-checked example cookbook.
- AI resources: `AGENTS.md`, modular `llms*.txt` files and machine-readable datasets.
- Reproducible extraction, validation and upstream-change workflows.

## Pinned sources

| Source | Branch | Commit |
| --- | --- | --- |
| rs2b2t/rs2b0t | `main` | `2fb49e8a2a6f40878d7d68e4567eab09fe24a640` |
| LostCityRS/Content | `289` | `88f3a11a306f1ab5a6be65f2234a2faecf98b6cc` |
| LostCityRS/Engine-TS | `289` | `ddd01b3f32f0a04a18f05a468da962f57d0a1708` |
| LostCityRS/Server | `main` | `0b6a0cb7d11667be0828ccec95ef02057763b768` |

`sources.lock.json` is the machine-readable source of truth.

**Evidence boundary:** API signatures and game records are source-verified from these public revisions. They are not tested against the live rs2b2t server. Upstream Lost City behaviour can differ from live behaviour.

## Local development

```bash
npm install
npm run docs:dev
```

Full regeneration:

```bash
npm run regenerate
```

Individual commands are documented in `docs/contributing/reproduction.md`.

## Repository layout

- `docs/` — VitePress documentation and generated pages.
- `data/api/` — generated API dataset.
- `data/game/` — generated revision 289 game datasets.
- `examples/` — original strict-TypeScript examples.
- `tools/` — upstream fetch, extraction, generation and validation.
- `tests/` — extraction and transformation tests.
- `vendor/rs2b0t-api/` — unmodified official declaration for type-checking.
- `workspace/` — ignored public upstream checkouts. Never committed.

## AI resources

Start with `llms.txt`, then use `llms-api.txt`, `llms-game.txt`, `llms-mechanics.txt`, `llms-examples.txt` and `llms-troubleshooting.txt`. `AGENTS.md` contains repository instructions for coding agents.

## Hard exclusions

This repository does not document or use the InTree Packet API, opcode tables, packet-send helpers, internal ABI-only modules, private scripts, credentials or exploit techniques.

## Licensing

Upstream source is MIT where stated. Game assets remain Jagex Ltd intellectual property; this repository publishes extracted textual records and independently written documentation, not assets. See `docs/contributing/licensing.md`.
