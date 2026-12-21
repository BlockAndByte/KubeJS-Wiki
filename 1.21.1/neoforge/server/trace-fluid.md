---
title: "Look through water with a ray trace"
topic_id: core.server.trace-fluid
kind: reference
folders:
  - server_scripts
---

Read `player.rayTrace(distance, fluids).block` to find the block along the player’s line of sight. The first argument is the maximum distance in blocks. The second controls whether the trace stops at fluids.

| Call | Result with water in front of stone |
| --- | --- |
| `player.rayTrace()` | Water at the player’s default reach |
| `player.rayTrace(6)` | Water |
| `player.rayTrace(6, true)` | Water |
| `player.rayTrace(6, false)` | Stone |

Check the trace result’s `type` before reading its `block` property. A one-block trace missed both targets. The measured default reach in this survival world was 4.5 blocks.
