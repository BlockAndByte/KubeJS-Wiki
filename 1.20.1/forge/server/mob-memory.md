---
title: "Check whether one mob sees another"
topic_id: core.server.mob-memory
kind: reference
folders:
  - server_scripts
---

After 60 ticks in a loaded chunk, `villager.canEntityBeSeen(cow)` returned true. The reverse call returned false. The result depends on which mob you ask, so avoid using this as a general test for an unobstructed path.
