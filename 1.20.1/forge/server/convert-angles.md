---
title: "Convert degrees and radians"
topic_id: core.server.convert-angles
kind: reference
folders:
  - server_scripts
---

Calling `KMath.rad(180)` returned `KMath.PI`, and `KMath.deg(KMath.PI)` returned 180.

## Issues

`Math.PI` was undefined in this build. Use `KMath.PI` for the numeric constant.
