---
title: "Spawn an entity in a level"
topic_id: core.server.spawn-entity
kind: reference
folders:
  - server_scripts
---

Use `level.spawnEntity(type, callback)` to add an entity to the level. The first argument selects the entity type. The callback receives the new entity so you can set its position and tags.

With `minecraft:pig` as the type, the callback set the position to `1, 100, 3` and added a tag. One pig with that tag appeared in the level. Calling `level.createEntity('minecraft:pig')` by itself created an object without adding it to the world.
