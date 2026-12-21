---
title: "Run a callback on a particle tick"
topic_id: core.client.particle-tick
kind: reference
folders:
  - client_scripts
---

Use `particle.onTick(callback)` to run a function when the particle ticks. Call `particle.onTick(null)` to remove it.

## What it does

The callback ran on the first tick. After `particle.onTick(null)`, the particle ticked again without calling the function. The count stayed at one.
