---
title: "Change individual block faces"
topic_id: core.startup.face-textures
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.face-textures.example1
---

Save this in `kubejs/startup_scripts/face-textures.js`. Restart the server.

## Syntax

`.textureSide(face, id)` replaces one face of a block model after the shared texture is assigned. This example belongs in the block registry.

## Example

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Give every face the oak log texture.
	event.create('timber').textureAll('minecraft:block/oak_log')
		// Override the upper face with oak end grain.
		.textureSide('up','minecraft:block/oak_log_top')
		// Set the north texture key to birch bark.
		.texture('north','minecraft:block/birch_log')
})
```

## What it does

The top face used oak end grain, north used birch bark and east retained the oak log texture.
