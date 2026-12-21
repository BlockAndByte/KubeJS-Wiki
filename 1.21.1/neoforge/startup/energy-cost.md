---
title: "Spend a fixed amount of stored energy"
topic_id: core.startup.energy-cost
kind: reference
folders:
  - startup_scripts
---

On a block entity with an energy attachment named `power`, read the storage with `blockEntity.attachments.get('power')`. Use `storage.useEnergy(amount, simulate)` for an operation that needs the whole amount.

## What it does

Each example starts with 80 energy. `useEnergy(20, false)` returned `true` and left 60. In a separate check, requesting 120 returned `false` and left all 80. Set the second argument to `true` to check affordability without spending energy.

For a partial transfer, `extractEnergy(120, false)` returned 25 and left 55 when the configured extraction limit was 25.

## Issues

> Avoid `removeEnergy` on this build. Starting with 80, `removeEnergy(20, false)` removed all 80. A request for 120 left the balance at −40. Even the simulated 20-unit request reported 80, although it left the balance unchanged.
