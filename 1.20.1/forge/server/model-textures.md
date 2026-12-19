---
title: "Merge texture references"
topic_id: core.server.model-textures
kind: reference
folders:
  - server_scripts
---

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. Calling `model.texture('top', 'minecraft:block/stone')` and then `model.textures({side: 'minecraft:block/dirt', particle: 'minecraft:block/stone'})` preserved all three texture keys.
