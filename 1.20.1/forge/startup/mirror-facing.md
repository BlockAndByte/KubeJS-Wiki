---
title: "Mirror a horizontal facing property"
topic_id: core.startup.mirror-facing
kind: reference
folders:
  - startup_scripts
---

For a north-facing block, `ctx.mirror(d)` returned south during the left-right mirror. Writing that direction with `ctx.setValue(face, ctx.mirror(d))` changed the resulting state. Mirroring south front-to-back kept it pointing south.
