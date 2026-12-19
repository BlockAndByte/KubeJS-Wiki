---
title: "Filter a block by its axis"
topic_id: core.server.block-id-axis
kind: reference
folders:
  - server_scripts
---

Block.id('minecraft:oak_log') matched the log without checking orientation. Adding `{axis:'x'}` as the second argument matched a sideways log on the X axis. Using `{axis:'y'}` rejected the same block.
