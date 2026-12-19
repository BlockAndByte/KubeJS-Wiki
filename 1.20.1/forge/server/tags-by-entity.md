---
title: "Read tag keys from an entity"
topic_id: core.server.tags-by-entity
kind: reference
folders:
  - server_scripts
---

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. Both `Tags.byEntity(arrow)` and `Tags.byEntityType(arrow.getType())` included the key from `Tags.entityType(Utils.id('minecraft:arrows'))`.
