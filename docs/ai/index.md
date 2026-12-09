---
title: AI scripting
---

# AI-assisted scripting

This repository publishes machine-readable API and game data plus modular `llms*.txt` resources so coding assistants can answer accurately without guessing.

## Start here

- [AI starter prompt](/ai/starter-prompt)
- [AGENTS.md](https://github.com/36y/rs2b2t-api-docs/blob/main/AGENTS.md)
- [llms.txt](https://github.com/36y/rs2b2t-api-docs/blob/main/llms.txt)
- [Machine-readable API reference](https://github.com/36y/rs2b2t-api-docs/blob/main/data/api/api.json)
- [Machine-readable game data](https://github.com/36y/rs2b2t-api-docs/tree/main/data/game)

## Module files

| File | Contents |
| --- | --- |
| `llms.txt` | Index and rules |
| `llms-full.txt` | Combined core context |
| `llms-api.txt` | Exact external API signatures |
| `llms-game.txt` | Revision 289 game data summary and schema |
| `llms-mechanics.txt` | Mechanics excerpts |
| `llms-examples.txt` | Example script sources |
| `llms-troubleshooting.txt` | Troubleshooting guide |

The same files are downloadable from the deployed site under `/ai/`.

## Rules for assistants

Assistants using this repository must:

- Import only from `@rs2b0t/api`.
- Use exact signatures from the declaration, not invented methods.
- Use revision 289 game data and cite it as upstream-derived.
- Never invent methods, coordinates, item IDs or requirements.
- Prefer official source evidence over memory.
- Distinguish upstream behaviour from live-server behaviour.
- Use async/await and `Execution` waits.
- Confirm actions using observable game state.
- Generate complete, buildable scripts.
- Disclose uncertainty.
- Never use internal packet APIs, opcode tables or exploit techniques.

## What is excluded

- Packet construction and manipulation.
- Internal client APIs that are not package exports.
- Private scripts or optimisation methods.
- Credentials, tokens and account data.
- Claims that upstream data is live rs2b2t data.

