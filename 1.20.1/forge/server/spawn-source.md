---
title: "Identify a mob spawner"
topic_id: core.server.spawn-source
kind: reference
folders:
  - server_scripts
---

When a pig spawned from a spawner, `event.type` identified a spawner spawn and `event.spawner` matched the source block entity's spawner. The block at `event.block` was air at the spawn position. Use the spawner property to identify the source.
