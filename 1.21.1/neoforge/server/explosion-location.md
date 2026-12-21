---
title: "Read the location of an explosion"
topic_id: core.server.explosion-location
kind: reference
folders:
  - server_scripts
---

In `LevelEvents.beforeExplosion` and `LevelEvents.afterExplosion`, `event.position` held the same coordinates as `event.x`, `event.y` and `event.z`. The summoned TNT had no living owner, so `event.exploder` was null. Check for a value before using it.
