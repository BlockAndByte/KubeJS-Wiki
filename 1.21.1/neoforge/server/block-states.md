---
title: "List the states of a block"
topic_id: core.server.block-states
kind: reference
folders:
  - server_scripts
---

Read `Block.getBlock('minecraft:oak_log').blockStates` to get the possible states of an oak log. Its three states correspond to the three axes. The default state uses the Y axis. Stone has just one state.

Use `state.id` for the block ID. All three orientations share the same block ID.
