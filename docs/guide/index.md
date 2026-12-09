---
title: Beginner learning path
---

# Beginner learning path

This path assumes you have never written TypeScript or used an AI assistant to build a script. Work through it in order. You do not need to read the full API reference first.

## The 20-step path

| Step | Topic | Where |
| ---: | --- | --- |
| 1 | What external scripting is | [Getting started](/guide/getting-started) |
| 2 | Install Git, Bun and an editor | [Development setup](/guide/development-setup) |
| 3 | Use the official script template | [Development setup](/guide/development-setup) |
| 4 | TypeScript fundamentals | [TypeScript primer](/guide/typescript-primer) |
| 5 | Imports, variables, functions and classes | [TypeScript primer](/guide/typescript-primer) |
| 6 | Async/await and `Execution` | [TypeScript primer](/guide/typescript-primer) |
| 7 | Understand the bot lifecycle | [Bot lifecycle](/guide/bot-lifecycle) |
| 8 | Write your first script | [Bot lifecycle](/guide/bot-lifecycle) |
| 9 | Build and load an external script | [Development setup](/guide/development-setup) |
| 10 | Understand game ticks | [Ticks and actions](/mechanics/ticks-and-actions) |
| 11 | Query NPCs and world objects | [Scripting basics](/guide/scripting-basics) |
| 12 | Manage inventory and equipment | [Scripting basics](/guide/scripting-basics) |
| 13 | Navigate | [Scripting basics](/guide/scripting-basics) |
| 14 | Bank | [Scripting basics](/guide/scripting-basics) |
| 15 | Settings | [Events, settings and paint](/guide/events-settings-paint) |
| 16 | Events | [Events, settings and paint](/guide/events-settings-paint) |
| 17 | Canvas paint overlays | [Events, settings and paint](/guide/events-settings-paint) |
| 18 | State machines | [Reliable scripts](/guide/reliability) |
| 19 | Error handling and recovery | [Reliable scripts](/guide/reliability) |
| 20 | Debugging and maintaining scripts | [Reliable scripts](/guide/reliability) and [Troubleshooting](/troubleshooting/) |

## Recommended first session

1. Install the tools and build the official template.
2. Change one log message.
3. Build and load it.
4. Run the [logging bot](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/logging-bot.ts) example.
5. Then try the [basic woodcutter](https://github.com/36y/rs2b2t-api-docs/blob/main/examples/beginner/basic-woodcutter.ts).

Do not start with a bank-standing, multi-skill script. The first goal is a script that builds, loads, starts, stops and logs correctly.

## How to read the API reference

Every generated API page shows the exact TypeScript signature and its public members. The focused manual pages under **API Reference** explain the common workflows. The generated pages are the canonical signature list; the cookbook shows complete examples.

## Ask an AI safely

Use the [AI starter prompt](/ai/starter-prompt) and [AGENTS.md](https://github.com/36y/rs2b2t-api-docs/blob/main/AGENTS.md). Tell the assistant to use only verified imports, exact signatures, revision 289 game data and observable completion checks.
