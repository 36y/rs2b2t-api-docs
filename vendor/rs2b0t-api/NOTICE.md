# @rs2b0t/api vendor copy

This directory contains an unmodified copy of the public `@rs2b0t/api`
declarations and runtime shim from:

- Repository: https://github.com/rs2b2t/rs2b0t
- Branch: `main`
- Commit: `2fb49e8a2a6f40878d7d68e4567eab09fe24a640`
- Files: `packages/rs2b0t-api/index.d.ts`, `packages/rs2b0t-api/index.js`
- License: MIT (see `LICENSE`)

It exists only so the example scripts in this repository can be type-checked
against the exact official declaration. It is not an independent API.

The shim throws unless loaded inside the rs2b2t bot client. Example builds mark
`@rs2b0t/api` as external; the client supplies the real ABI at runtime.
