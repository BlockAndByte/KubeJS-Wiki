---
title: "Check fence gate waterlogging support"
topic_id: core.startup.fence-gate-waterlogging
kind: reference
folders:
  - startup_scripts
---

A fence gate builder already supports waterlogging. Calling `canBeWaterlogged()` tells you whether the block supports that property. It does not tell you whether a placed gate contains water.

The older `getWaterlogged()` reports the same capability. Passing `false` to the deprecated `setWaterlogged` leaves the existing property in place.
