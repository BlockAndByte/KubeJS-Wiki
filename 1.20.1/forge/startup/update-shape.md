---
title: "Update a block shape during placement"
topic_id: core.startup.update-shape
kind: reference
folders:
  - startup_scripts
---

The placement handler called `ctx.updateShape('down', base.blockState, ctx.level, pos, base.pos)` with the direction, adjacent state, level, new position and neighbor position. The updated state contained fluid, and the placed grate remained waterlogged.
