---
title: "Change particle velocity"
topic_id: core.client.particle-speed
kind: reference
folders:
  - client_scripts
---

Use `particle.setSpeed([x, y, z])` on a KubeJS animated particle. The three values control movement along the X, Y and Z axes, in blocks per tick.

## What it does

With gravity disabled and friction set to `0.5`, a particle starting at X = 1 with velocity `[1, 0, 0]` moved to X = 2 on its first tick. Its X velocity then fell to `0.5`. Y and Z stayed fixed.

Read the velocity with `getXSpeed()`, `getYSpeed()` and `getZSpeed()`. Read position with `getX()`, `getY()` and `getZ()`. Setting gravity to `1` moved a stationary particle downward on its next tick.
