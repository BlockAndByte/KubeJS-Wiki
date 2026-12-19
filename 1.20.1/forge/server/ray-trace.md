---
title: "Trace what an entity is looking at"
topic_id: core.server.ray-trace
kind: reference
folders:
  - server_scripts
---

With water in front of stone, `zombie.rayTrace(6)` hit the water. Calling `zombie.rayTrace(6, false)` ignored the water and hit stone at Z 4. The result's `distance` remained six, the requested range. A closer zombie became the target when added. A miss returned `NaN` for all three hit coordinates.

## Issues

The no-argument call worked on a player but threw an exception on the zombie when the reach attribute was absent. Pass the range explicitly for that mob.
