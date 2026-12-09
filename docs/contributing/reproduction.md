---
title: Reproduction
---

# Reproduction

Every generated artifact is reproducible from public sources.

## Full regeneration

```bash
npm run regenerate
```

That runs:

1. `upstream:fetch` - clone or fetch the pinned revisions into `workspace/`.
2. `extract` - API and revision 289 content extraction.
3. `audit:members` - member-level declaration/implementation comparison.
4. `test` - extraction, API and data-edge-case tests.
5. `generate` - API pages, game pages, AI resources, static data sync.
6. `examples:typecheck` and `examples:build` - strict TypeScript and ESM builds.
7. `validate` - datasets, links, navigation, examples, provenance and exclusions.
8. `docs:build` - VitePress build.

## Individual steps

```bash
npm run upstream:fetch
npm run audit:api
npm run audit:members
npm run extract
npm run generate
npm run examples:typecheck
npm run examples:build
npm test
npm run validate
npm run docs:build
```

## Upstream check

```bash
npm run upstream:report
```

This compares the pinned SHAs with the current remote heads and writes `research/upstream-change-report.md`. It does not modify documentation and does not merge anything.

## Requirements

- Node.js 24+
- npm
- Git
- Bun (for example builds; the official script template also uses Bun)

## Development-server security

`npm run docs:dev` binds to `127.0.0.1`. Do not expose the VitePress/Vite development server to an untrusted network. The published site is the static build; it has no production runtime dependencies. `npm audit --omit=dev` is part of pull-request validation.

## Workspace

Upstream checkouts live in `workspace/` and are ignored by git. Do not commit them. The repository commits only extracted records, generated documentation and original examples.

## Optional browser audit

With the built site served on port 4173, a local headless Chrome check can be run with:

```bash
npx vitepress preview docs --port 4173
node tools/validation/browser-audit.mjs
```

It writes screenshots and `research/browser-audit.json`, and checks navigation, search, game-table loading, data downloads, copy buttons, dark mode and console errors. It requires a local Chrome installation.
