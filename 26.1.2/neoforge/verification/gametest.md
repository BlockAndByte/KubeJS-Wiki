---
title: Run headless GameTests
topic_id: core.verification.gametest
kind: troubleshooting
section: Verification tools
related:
  - core.verification.read-errors
  - core.verification.reload-server
  - core.verification.local-web-server
---

The verified `runGameTestServer` setup used NeoForge ModDevGradle and Java 25 for Minecraft. The headless server ran in a separate test world. Its passing suite included startup registration, shapeless crafting, shaped crafting, block entity dispatch, and Minecraft's built-in sanity test.

Assert the resulting game state. A clean reload proves a script loaded. A recipe assertion proves the grid and output behaved as intended.

For brewing, allow the placed stand to tick normally. The verified test checks that the water bottle and ingredient are still present at tick 399, then checks at tick 405 that the bottle contains Swiftness and the ingredient is gone.

## What it does

Runs the headless NeoForge assertions in a separate test world.
