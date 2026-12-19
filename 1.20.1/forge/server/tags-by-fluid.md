---
title: "Read tag keys from a fluid"
topic_id: core.server.tags-by-fluid
kind: reference
folders:
  - server_scripts
---

Load `const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')`. The stream returned by `Tags.byFluid(water)` contained the key from `Tags.fluid(Utils.id('minecraft:water'))`.
