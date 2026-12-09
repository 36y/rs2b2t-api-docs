---
title: API coverage and audit
---

# API coverage and compatibility audit

This audit uses only the official public [rs2b2t/rs2b0t main](https://github.com/rs2b2t/rs2b0t/tree/main), pinned at commit `2fb49e8a2a6f40878d7d68e4567eab09fe24a640` (verified 9 December 2026).

## External API boundary

The external surface is determined by **all** of:

1. `packages/rs2b0t-api/index.js` - what an external script actually receives at runtime.
2. `packages/rs2b0t-api/index.d.ts` - the TypeScript contract.
3. `src/bot/runtime/abi.ts` - what the client installs on `globalThis.__rs2b0t`.

A name installed on the ABI but not re-exported by `@rs2b0t/api` is **not** a public external import. The InTree Packet API, opcode tables and packet-send helpers are excluded from this site, navigation, examples and AI resources.

## Current results

| Metric | Count |
| --- | ---: |
| Runtime exports from `index.js` | 184 |
| Public external exports (runtime + declaration) | 184 |
| Runtime/declaration drift at name level | 0 |
| Public documented members | 269 |
| ABI-installed names | 195 |
| ABI-only names (excluded) | 11 |
| Declaration-only types/interfaces | 56 |

The extraction is performed by `tools/extraction/extract-api.mjs` using the TypeScript AST, not only regular expressions. It compares runtime destructuring, declarations and ABI object keys, then emits `data/api/api.json`.

Full details are on the [generated member audit](/api/generated-audit). The generated reference includes both runtime exports and the 56 type-only declarations.

## ABI-only names

`11` names are installed on `globalThis.__rs2b0t` but not re-exported by the external package. Their identifiers are intentionally not published in this documentation or in the public datasets; only the count is published. Use only names that appear in the [generated API reference](/api/reference/).

## Member-level audit

`npm run audit:members` compares every documented declaration member against the public implementation directories. Current result:

- **348 declaration member signatures checked, 348 matched.**
- All **269** members counted in the generated runtime-export dataset are present; the remaining checks are constructor and property signatures.
- **0 high-severity missing members.**
- **2 medium known differences:** `Shop.sell` and `Shop.sellAll` accept an optional selector in implementation but not in the published declaration. This is documented on [Shops](/api/shops).
- Informational only: the implementation exposes non-public members not present in the declaration, and `Bank.items()` rows may include an optional `noted` field at runtime that `BankItemSnapshot` does not declare.

Name-level equality does not prove every parameter type, callback type or return type text is identical. The generated reference uses the official declaration as the external contract. Manual pages call out documented runtime semantics, including dispatch-versus-completion and known selector extensions where the declaration is narrower than the implementation.

## Maintenance rule

1. Update `sources.lock.json` to the new commit.
2. Run `npm run audit:api` and `npm run extract`.
3. Review `data/api/api.json` and the generated audit.
4. Update manual pages and examples.
5. Never substitute a private fork for public API evidence.



