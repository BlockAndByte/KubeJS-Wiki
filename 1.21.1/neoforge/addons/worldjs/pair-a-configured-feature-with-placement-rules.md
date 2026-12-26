---
title: "Pair a configured feature with placement rules"
topic_id: addon.worldjs.pair-a-configured-feature-with-placement-rules
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.pair-a-configured-feature-with-placement-rules.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_pair-a-configured-feature-with-placement-rules.js`. Restart Minecraft.

## Syntax

`event.create(id, type).spreadWidth(width).spreadHeight(height).maxHeight(height).withPlacement(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:short_vines'` | Registry name for the new entry. |
| `type` | `'minecraft:twisting_vines'` | Selects the builder type. |
| `width` | `3` | Horizontal size of the area. |
| `spreadHeight.height` | `2` | Vertical size of the area. |
| `maxHeight.height` | `4` | Vertical size of the area. |
| `withPlacement.id` | `'kubejs:vine_sites'` | Identifies the entry. |
| `callback` | `placement => { … }` | Defines where the generated feature can be placed. |

`placement.jsonModifier(json)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:rarity_filter', chance: 4 }` | JSON definition to register. |

`withPlacement(id, callback)` gives the placement a separate ID. `withPlacement(callback)` uses the configured feature ID. `jsonModifier(json)` appends one placement rule.

## Example

```javascript
// Register a configured feature and its placement together.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Supply the configured feature ID and the twisting vines builder.
	event.create('kubejs:short_vines', 'minecraft:twisting_vines')
		.spreadWidth(3)
		.spreadHeight(2)
		.maxHeight(4)
		// Set the placed feature ID and configure its placement rules.
		.withPlacement('kubejs:vine_sites', placement => {
			// Set the modifier type and its one-in-four chance.
			placement.jsonModifier({ type: 'minecraft:rarity_filter', chance: 4 })
			placement.jsonModifier({ type: 'minecraft:in_square' })
		})
})
```

## What it does

The placed feature referenced `kubejs:short_vines`. Its rules kept the rarity filter before the square placement. This does not add the feature to a biome.
