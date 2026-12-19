---
title: "Match a block entity by type"
topic_id: core.server.tile-filter
kind: reference
folders:
  - server_scripts
---

The predicate `Block.entity('minecraft:chest')` matched the chest and rejected the air above it. Adding `.data(n => n.Items.size() === 1)` rejected the empty chest and matched after inserting an apple.
