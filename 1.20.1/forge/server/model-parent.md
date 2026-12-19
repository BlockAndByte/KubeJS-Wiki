---
title: "Omit a generated model parent"
topic_id: core.server.model-parent
kind: reference
folders:
  - server_scripts
---

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. The default parent was `minecraft:block/cube`. Calling `model.parent('')` omitted the parent field.
