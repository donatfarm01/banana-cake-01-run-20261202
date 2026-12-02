# Build notes — One Pound, One Perfect Banana Cake

- Bounty: `u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5`
  ($2, Growth, AI pairwise judge, no floor, entry fee $0).
- Deadline: 2026-12-03T14:00:00Z. Built after opening (2026-12-02T14:00:00Z).

## Entry

`main.ts` writes a single constant recipe to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` when set). No randomness, no clock, no network.

Recipe: 985 characters / 996 bytes UTF-8 — inside the 1–1000 gate.
Covers every judge criterion in order:
1. Complete: 1 lb (454 g) each of flour, butter, sugar, eggs, very ripe
   bananas; mixing + baking steps with times and temperatures.
2. Beginner-clear: ordered steps, 175°C (350°F), 23×13 cm loaf tin, skewer
   doneness test, timings (3 min creaming, 60–65 min bake, 10 min cooling).
3. Delicious: tender buttery crumb, caramelised edges, warm banana-bread
   aroma, served warm with salted butter.
4. Two variations: chocolate chunks + toasted walnuts (fold-in) vs
   cinnamon-sugar streusel (topping) — genuinely different.
5. Three tips with reasons: moist crumb (don't overmix — gluten toughens),
   even rise (room-temp eggs/butter, no peeking before 50 min), banana
   flavour (skins almost black — darker means sweeter).

Three concepts were drafted (nostalgic / precision / beginner-first);
the precision concept was implemented.

`main.ts` was written in two real edit steps (initial write, then a
verifyWritten edit adding the runtime 1–1000 gate self-check).

## Verification (2026-12-02 ~22:12 WITA)

- Fresh runs (MAKEFUN_OUTPUT_DIR to two temp dirs): both printed
  `wrote entry.txt (985 characters)`; outputs byte-identical (`cmp` clean).
- Gate: 985 chars, 996 bytes, non-whitespace, no trailing newline.
- Kit check (`node cli/makefun.mjs check --kit . --repo <repo>`,
  no transcripts yet — parent bundles):
  - pass: competition_open, snapshot (4 files, 5,170 bytes),
    license_osi (SPDX MIT), entrypoint (main.ts, node22)
  - FAIL (expected, parent's step): transcripts_present — no bundle yet
  - at-submission checks pending parent's GitHub repo creation + push
    (repo_public, repo_owner — .makefun/owner.json present with the
    primary wallet, repo_created_after_open, commit_in_repo).

## Not done here (parent's steps)

- No submit, no bundle, no GitHub repo creation/push, no keypair use.
