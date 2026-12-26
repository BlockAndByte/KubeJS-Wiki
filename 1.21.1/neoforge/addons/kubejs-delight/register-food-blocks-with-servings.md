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

`event.create(id, type).bites(count).sliceItem(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:apple_pie'` | Registry name for the new entry. |
| `type` | `'farmersdelight:pie'` | Selects the builder type. |
| `count` | `3` | Number of bites available before the food block is consumed. |
| `sliceItem.id` | `'minecraft:apple'` | Item identifier used by the builder. |

`event.create(id, type).servingsAmount(count).servingItems(ids).hasLeftovers(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:shared_meal'` | Registry name for the new entry. |
| `type` | `'farmersdelight:feast'` | Selects the builder type. |
| `count` | `3` | Number of servings available from the block. |
| `ids` | `['minecraft:bread']` | Item IDs representing individual servings. |
| `enabled` | `false` | Controls whether the last serving leaves a remainder. |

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
