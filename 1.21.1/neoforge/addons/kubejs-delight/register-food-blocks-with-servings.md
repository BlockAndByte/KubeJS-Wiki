---
title: "Register food blocks with servings"
topic_id: addon.kubejs-delight.register-food-blocks-with-servings
kind: guide
addon_id: kubejs-delight
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-delight.register-food-blocks-with-servings.example1
---

Requires [KubeJS Delight 1.21.1-1.1.6](overview.md).

Save this in `kubejs/startup_scripts/kubejs-delight_register-food-blocks-with-servings.js`. Restart Minecraft.

## Syntax

`bites(count)` sets the pie limit and `sliceItem(id)` selects the slice. Use `servingsAmount(count)` and `servingItems(ids)` for a feast.

## Example

```javascript
// Register two foods as blocks using the startup callback.
StartupEvents.registry('block', event => {
	// Give the pie a registry ID and choose the Farmer's Delight pie builder.
	event.create('kubejs:apple_pie', 'farmersdelight:pie')
		.bites(3)
		.sliceItem('minecraft:apple')
	// Give the meal a registry ID and choose the feast builder.
	event.create('kubejs:shared_meal', 'farmersdelight:feast')
		.servingsAmount(3)
		.servingItems(['minecraft:bread'])
		.hasLeftovers(false)
})
```

## What it does

The registered pie reported three bites and an apple slice. The feast reported three servings and a bread item. These examples need separate models and textures for display.
