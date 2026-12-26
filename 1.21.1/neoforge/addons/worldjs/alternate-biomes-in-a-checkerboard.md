---
title: "Alternate biomes in a checkerboard"
topic_id: addon.worldjs.alternate-biomes-in-a-checkerboard
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.alternate-biomes-in-a-checkerboard.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_alternate-biomes-in-a-checkerboard.js`. Restart Minecraft.

## Syntax

`source.biomes(ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ids` | `['minecraft:plains', 'minecraft:desert']` | Biome IDs affected by the change. |

`source.size(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `3` | Size of the configured entry. |

`biomes(ids)` supplies an ordered list. `size(value)` sets the checkerboard scale.

## Example

```javascript
// Register a checkerboard biome source in a new preset.
ServerEvents.registry('worldgen/world_preset', event => {
	// Give the preset its own ID.
	event.create('kubejs:checker_fields')
		// Supply the dimension, dimension type, generator and configuration callback.
		.withDimension('minecraft:overworld', 'minecraft:overworld', 'minecraft:noise', generator => {
			generator.noiseSettings('minecraft:overworld')
			// Select the checkerboard source and supply its configuration callback.
			generator.biomeSource('minecraft:checkerboard', source => {
				// Alternate plains and desert in that order.
				source.biomes(['minecraft:plains', 'minecraft:desert'])
				source.size(3)
			})
		})
})
```

## What it does

The preset stored plains and desert in order with scale three. This verifies the configuration before world generation.
