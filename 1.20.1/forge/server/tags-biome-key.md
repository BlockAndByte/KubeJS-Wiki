---
title: "Create a biome tag key"
topic_id: core.server.tags-biome-key
kind: reference
folders:
  - server_scripts
---

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. `Tags.biome(Utils.id('minecraft:is_forest')).location()` returned the forest tag ID. Creating the key does not check biome membership.
