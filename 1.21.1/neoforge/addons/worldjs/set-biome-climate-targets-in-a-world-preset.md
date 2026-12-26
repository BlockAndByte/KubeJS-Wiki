---
title: "Set biome climate targets in a world preset"
topic_id: addon.worldjs.set-biome-climate-targets-in-a-world-preset
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.set-biome-climate-targets-in-a-world-preset.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_set-biome-climate-targets-in-a-world-preset.js`. Restart Minecraft.

## Syntax

`list.forBiome(id).temperature(value).humidity(humidity).continentalness(continentalness).erosion(erosion).depth(depth).weirdness(weirdness).offset(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:plains'` | Biome to place at the specified climate target. |
| `temperature.value` | `-0.5` | Temperature assigned to the entry. |
| `humidity` | `-0.25` | Target value on this climate axis for biome placement. |
| `continentalness` | `0.125` | Target value on this climate axis for biome placement. |
| `erosion` | `0.25` | Target value on this climate axis for biome placement. |
| `depth` | `0.5` | Depth of the area. |
| `weirdness` | `0.75` | Target value on this climate axis for biome placement. |
| `offset.value` | `0.125` | Displacement from the current position. |

`list.forBiome(id).temperature(min, max).humidity(minimum, maximum).continentalness(minimum, maximum).erosion(minimum, maximum).depth(minimum, maximum).weirdness(minimum, maximum)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:desert'` | Biome to place at the specified climate target. |
| `min` | `0.25` | Lower bound of the range. |
| `max` | `0.75` | Upper bound of the range. |
| `humidity.minimum` | `0.25` | Lower bound of the range. |
| `humidity.maximum` | `0.75` | Upper bound of the range. |
| `continentalness.minimum` | `0.25` | Lower bound of the range. |
| `continentalness.maximum` | `0.75` | Upper bound of the range. |
| `erosion.minimum` | `0.25` | Lower bound of the range. |
| `erosion.maximum` | `0.75` | Upper bound of the range. |
| `depth.minimum` | `0.25` | Lower bound of the range. |
| `depth.maximum` | `0.75` | Upper bound of the range. |
| `weirdness.minimum` | `0.25` | Lower bound of the range. |
| `weirdness.maximum` | `0.75` | Upper bound of the range. |

`forBiome(id)` adds a climate target. Each climate axis takes one value or a minimum and maximum. `offset(value)` supplies a separate distance penalty.

## Example

```javascript
// Define two biome targets in a new world preset.
ServerEvents.registry('worldgen/world_preset', event => {
	// Set up an Overworld preset with noise terrain.
	event.create('kubejs:climate_targets')
		// Supply the dimension, dimension type, generator and callback.
		.withDimension('minecraft:overworld', 'minecraft:overworld', 'minecraft:noise', generator => {
			generator.noiseSettings('minecraft:overworld')
			// Supply the biome source type and its configuration callback.
			generator.biomeSource('minecraft:multi_noise', source => {
				source.usingParameters(list => {
					// Set one target value per axis for plains.
					list.forBiome('minecraft:plains')
						.temperature(-0.5)
						.humidity(-0.25)
						.continentalness(0.125)
						.erosion(0.25)
						.depth(0.5)
						.weirdness(0.75)
						.offset(0.125)
					// Use ranges for the desert target.
					list.forBiome('minecraft:desert')
						// Set minimum and maximum temperature.
						.temperature(0.25, 0.75)
						// Set minimum and maximum humidity.
						.humidity(0.25, 0.75)
						// Set minimum and maximum continentalness.
						.continentalness(0.25, 0.75)
						// Set minimum and maximum erosion.
						.erosion(0.25, 0.75)
						// Set minimum and maximum depth.
						.depth(0.25, 0.75)
						// Set minimum and maximum weirdness.
						.weirdness(0.25, 0.75)
				})
			})
		})
})
```

## What it does

The registered biome source contained both targets. Plains retained six single values and its offset. Desert retained six ranges from 0.25 to 0.75. The check reads the settings without generating terrain.
