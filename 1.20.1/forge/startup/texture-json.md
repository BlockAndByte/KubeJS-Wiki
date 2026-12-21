---
title: "Set item textures with JSON"
topic_id: core.startup.texture-json
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.texture-json.example1
---

Save this in `kubejs/startup_scripts/texture-json.js`. Restart the server.

## Syntax

`.textureJson(textures)` maps layer names to texture IDs. The color callback takes the stack and tint index.

## Example

```javascript
// Select the item registry and supply its callback.
StartupEvents.registry('item', event => {
	// Use the vanilla diamond texture for the gem.
	event.create('gem').textureJson({layer0:'minecraft:item/diamond'})
		// Receive the item stack and layer index and return green.
		.color((stack,index) => Color.of(0x00ff00))
})
```

## What it does

The registered item model used the diamond texture on layer zero. Its tint callback returned green.
