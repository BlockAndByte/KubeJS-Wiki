---
title: "Read placement direction and hit position"
topic_id: core.startup.placement-angles
kind: reference
folders:
  - startup_scripts
---

The replacement and placement callbacks both reported south for `ctx.horizontalDirection` and `ctx.nearestLookingDirection`, down for `ctx.nearestLookingVerticalDirection`, and the main hand for `ctx.hand`. For the centered hit on the block at x = 0, `ctx.clickLocation.x()` returned 0.5.
