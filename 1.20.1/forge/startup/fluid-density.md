---
title: "Check lighter-than-air behavior"
topic_id: core.startup.fluid-density
kind: reference
folders:
  - startup_scripts
---

The fluid with negative density reported true for `isLighterThanAir()`. Its positive-density control reported false.

## Issues

Calling `gaseous()` without changing density left the Forge fluid type reporting false. This test reads the flag only and makes no claim about flow direction.
