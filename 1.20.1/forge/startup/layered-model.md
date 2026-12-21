---
title: "Set item texture layers"
topic_id: core.startup.layered-model
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.layered-model.example1
---

Save this in `kubejs/startup_scripts/layered-model.js`. Restart the server.

## Syntax

`.texture(layer, id)` assigns another texture above the base layer.

## Example

```javascript
// Select the item registry and supply its callback.
StartupEvents.registry('item', event => {
	// Register a handheld item.
	event.create('garden').parentModel('minecraft:item/handheld')
		.texture('minecraft:item/diamond_hoe')
		// Set the second texture layer to the stick resource.
		.texture('layer1','minecraft:item/stick')
		// Tint layer one red using the stack and layer index.
		.color(1,(stack,index) => Color.of(0xff0000))
})
```

## What it does

The client loaded the handheld parent, a diamond hoe on layer zero and a stick on layer one. The tint callback for layer one returned red.
