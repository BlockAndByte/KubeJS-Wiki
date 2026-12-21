---
title: "Spawn lightning at a block"
topic_id: core.server.lightning
kind: reference
folders:
  - server_scripts
---

Call `spawnLightning` on a block from the level. Each form created a lightning bolt in the test world.

| Call | Arguments |
| --- | --- |
| `block.spawnLightning()` | No arguments |
| `block.spawnLightning(true)` | Request a visual-only bolt |
| `block.spawnLightning(false, player)` | Request a regular bolt and name the player as its cause |

Only the third bolt recorded the player as its cause. These checks counted entities and inspected attribution. They did not measure fire or damage.
