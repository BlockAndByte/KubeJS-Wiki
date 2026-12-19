---
title: "Set face texture coordinates"
topic_id: core.server.model-uv
kind: reference
folders:
  - server_scripts
---

Use `dev.latvian.mods.kubejs.client.ModelGenerator` through `Java.loadClass()` to build model JSON. `face.tex('#top').cull().uv(0, 0, 16, 16).tintindex(1)` wrote the top texture reference, an upper-face culling direction, a UV rectangle ending at 16 and tint index 1. The other face omitted UV coordinates.
