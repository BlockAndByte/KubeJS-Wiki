---
title: "Check whether a block is replaceable"
topic_id: core.startup.default-replacement
kind: reference
folders:
  - startup_scripts
---

The replacement callback read `ctx.canBeReplaced()` as false on the support block. Returning that value left the support in place and put the new block above it.
