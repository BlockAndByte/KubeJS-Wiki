---
title: "Recolor a texture with a stencil"
topic_id: core.client.texture-stencil
kind: reference
folders:
  - client_scripts
---

The call `event.stencil('kubejs:item/sample', 'sample', {'#ff0000':'#00ff00'})` takes the target texture ID, source stencil name and replacement color map. With a PNG at `kubejs/assets/kubejs/textures/stencil/sample.png`, the client generated a texture at `kubejs:textures/item/sample.png`. Red became green. Blue and transparency were preserved.
