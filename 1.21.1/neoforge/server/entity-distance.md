---
title: "Filter entities by distance"
topic_id: core.server.entity-distance
kind: reference
folders:
  - server_scripts
---

Use `filterDistance` on an entity list. Both forms return the entities within the requested distance.

| Arguments in order | Search center |
| --- | --- |
| `x, y, z, distance` | Three coordinates followed by the distance in blocks |
| `blockPos, distance` | A block position followed by the distance in blocks |

A search within two blocks of the player’s coordinates or block position included the player. Moving the center ten blocks along X excluded the player.
