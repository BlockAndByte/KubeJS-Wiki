---
title: "Bounce an entity after landing"
topic_id: core.startup.bounce-entity
kind: reference
folders:
  - startup_scripts
---

In the afterFallenOn callback, `ctx.velocity.y()` was -2. Calling `ctx.bounce(0.5)` changed vertical motion to 1.
