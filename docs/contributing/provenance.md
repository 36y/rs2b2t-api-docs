---
title: Provenance and accuracy
---

# Provenance and accuracy

## Evidence labels

| Label | Meaning |
| --- | --- |
| **Source verified** | Read directly from a pinned public upstream file. |
| **Derived from verified source** | Computed from verified data, such as a noted-item display label. |
| **Runtime tested** | Observed on a running server. This repository does not claim this for generated datasets. |
| **Unverified** | Not confirmed. Live rs2b2t behaviour is the main example. |

## Where provenance lives

- `sources.lock.json` — repository, branch, commit, revision and verification date.
- `data/api/api.json` — source files and commit.
- `data/game/*.json` — `meta.source` plus per-record config file/line and map source files.
- Generated docs — source links and commit on each API page.
- AI resources — a header stating the pinned revision and evidence boundary.

## What is not claimed

- Upstream Lost City behaviour is not automatically live rs2b2t behaviour.
- A parsed spawn coordinate is not proof that the entity is present on live rs2b2t.
- A config `next_loc_stage` is not proof of a usable live transition.
- An extracted shop price is not a live price simulation.
- Quest rewards are not invented when the source does not express them machine-readably.

## Updating

1. Update `sources.lock.json` with the new commit and date.
2. Run `npm run regenerate`.
3. Review the generated diff, especially API drift and game data counts.
4. Update manual explanations where the source changed.
5. Open a pull request. Never auto-merge upstream changes.
