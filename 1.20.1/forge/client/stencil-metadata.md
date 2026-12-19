---
title: "Keep metadata when recoloring a stencil"
topic_id: core.client.stencil-metadata
kind: reference
folders:
  - client_scripts
---

Place `sample.png.mcmeta` beside `sample.png` in `kubejs/assets/kubejs/textures/stencil/`. When `event.stencil()` created two textures from this stencil, both generated `.png.mcmeta` files retained the original `blur` and `clamp` settings. The same red source pixel became green in the first texture and blue in the second.
