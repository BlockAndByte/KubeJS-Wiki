---
title: "Set placement rules for flowers"
topic_id: addon.worldjs.set-placement-rules-for-flowers
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.set-placement-rules-for-flowers.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_set-placement-rules-for-flowers.js`. Restart Minecraft.

## Syntax

`event.create(id).configuredFeature(id).modifiers(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:meadow_flowers'` | Registry name for the new entry. |
| `configuredFeature.id` | `'minecraft:flower_plain'` | Identifies the entry. |
| `callback` | `placement => { … }` | Adds placement rules for the selected feature. |

`configuredFeature(id)` references a configured feature. `modifiers(callback)` supplies the placement rules in order. Use `placement.minecraft` for vanilla modifiers.

## Example

```javascript
// Register a placed feature with the world-generation callback.
ServerEvents.registry('worldgen/placed_feature', event => {
	// Reference the existing vanilla plains flower feature.
	event.create('kubejs:meadow_flowers')
		.configuredFeature('minecraft:flower_plain')
		.modifiers(placement => {
			placement.minecraft.rarityFilter(4)
			placement.minecraft.inSquare()
			placement.minecraft.biome()
		})
})
```

## What it does

The registry listed the rarity filter, horizontal spread and biome filter in that order. Registering a placed feature alone does not attach it to any biome.
