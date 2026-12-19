---
title: "Read a block after breaking it"
topic_id: core.server.read-broken-block
kind: reference
folders:
  - server_scripts
---

In the break callback, `event.block.id` identified the oak planks. A new `level.getBlock(0, 80, 0).id` lookup after destruction returned air.

## Issues

A block reference read before the break still reported planks afterward. Fetch the position again before deciding whether the space is empty.
