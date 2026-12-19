---
title: "Protect one block from an explosion"
topic_id: core.server.explosion-exclude-block
kind: reference
folders:
  - server_scripts
---

Find the target in `event.affectedBlocks` and pass its block object to `event.removeAffectedBlock(block)`. The white wool survived while adjacent red wool broke. Read the position again from the level to check the result.
