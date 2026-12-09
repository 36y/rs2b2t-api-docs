---
title: Script cookbook
---

# Script cookbook

All examples are original, use only public `@rs2b0t/api` imports, are type-checked against the official declaration and are built as ESM bundles. They are teaching references, not competitive optimisation scripts.

Download the source files from the deployed site under /examples/ or from the repository's examples/ directory. They have **not** been tested in the live game by this repository. Verify names, coordinates, shop stock and requirements in game before relying on them.

## Example directories

- [Beginner examples](/cookbook/beginner)
- [Intermediate examples](/cookbook/intermediate)
- [Advanced examples](/cookbook/advanced)

## How to use an example

1. Copy the `.ts` file into your script project's `src/` directory.
2. Change the file name and manifest name/description.
3. Build with the official template.
4. Load the resulting `dist/bot.js`.
5. Observe, log and adjust instead of assuming coordinates or names are live.

## Rules every example follows

- Imports only from `@rs2b0t/api`.
- Default-exports `defineBot({...})`.
- Waits for `Game.ingame()` / `Game.sceneReady()` before acting.
- Uses `Execution` waits, never bare timers.
- Confirms important actions with observable state.
- Handles ordinary failure by logging and retrying with a delay.
- Avoids packet APIs, internal modules and private techniques.

## Source

The files are in [\`examples/\`](https://github.com/36y/rs2b2t-api-docs/tree/main/examples). They are also ready to download as text from GitHub.

