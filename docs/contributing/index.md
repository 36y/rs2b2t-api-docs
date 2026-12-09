---
title: Developer resources
---

# Developer resources

This repository is both a documentation site and a reproducible extraction pipeline.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run upstream:fetch` | Clone/fetch the pinned public upstream revisions into `workspace/` |
| `npm run extract` | Rebuild `data/api/` and `data/game/` |
| `npm run audit:members` | Compare declaration members with the public implementation |
| `npm run generate` | Regenerate API pages, game pages, AI resources and synced static data |
| `npm run validate` | Validate datasets, links, navigation, examples and provenance |
| `npm run examples:typecheck` | Type-check every example with strict TypeScript |
| `npm run examples:build` | Build every example as ESM |
| `npm run docs:build` | Regenerate and build the VitePress site |
| `npm run upstream:report` | Compare the pinned revisions with upstream heads |
| `npm run regenerate` | Fetch, extract, generate, validate and build |

## Source lock

`sources.lock.json` records the repository URLs, branches, commit SHAs, revision and verification date for every approved upstream.

## Generated artifacts

- `data/api/api.json` - machine-readable external API.
- `data/game/*.json` - revision 289 game datasets.
- `docs/api/reference/*.md` - generated API pages.
- `docs/game/*.md` - game database pages.
- `AGENTS.md`, `llms*.txt` - AI resources.
- `docs/public/data/**` - static copies served by GitHub Pages (sync step).

Manual explanations are kept separate from generated data. Generated files include a provenance meta block.

## CI

GitHub Actions workflows:

- `docs.yml` - validates, builds and deploys GitHub Pages.
- `validation.yml` - runs checks on pull requests.
- `upstream-check.yml` - scheduled comparison against upstream heads. It opens a reviewable change report and never auto-merges upstream changes.

## Licensing

See [Licensing and attribution](/contributing/licensing).

## Reproduction

See [Reproduction](/contributing/reproduction) and [Provenance](/contributing/provenance).


