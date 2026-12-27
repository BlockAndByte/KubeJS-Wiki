---
title: "Select a default world preset"
topic_id: addon.worldjs.select-a-default-world-preset
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.select-a-default-world-preset.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_select-a-default-world-preset.js`. Restart Minecraft.

## Syntax

`event.create(id).addToNormalPresetList().withDimension(id, type, generator, callback).asDefaultPreset()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:flat_hills'` | Registry name for the new entry. |
| `withDimension.id` | `'minecraft:overworld'` | Identifies the entry. |
| `type` | `'minecraft:overworld'` | Dimension type that supplies the world’s settings. |
| `generator` | `'minecraft:flat'` | World generator used for this dimension. |
| `callback` | `flat => { … }` | Configures the generator for the new dimension. |

`asDefaultPreset()` records the current preset as the WorldJS default.

## Example

```javascript
// Select a flat preset as the WorldJS default.
ServerEvents.registry('worldgen/world_preset', event => {
	// Give the preset an ID and include it in the normal preset list.
	event.create('kubejs:flat_hills').addToNormalPresetList()
		// Supply dimension ID, dimension type, generator type and configuration callback.
		.withDimension('minecraft:overworld', 'minecraft:overworld', 'minecraft:flat', flat => {
			flat.biome('minecraft:plains')
			// Place one bedrock layer at the bottom.
			flat.addLayer(1, 'minecraft:bedrock')
			// Add 60 layers of dirt above the bedrock.
			flat.addLayer(60, 'minecraft:dirt')
			// Cover the surface with one layer of grass.
			flat.addLayer(1, 'minecraft:grass_block')
		})
		.asDefaultPreset()
})
```

## What it does

The builder accepted the default setting for `kubejs:flat_hills` and the preset registry contained that key. The creation screen reads this setting. Opening Create New World and switching to the World tab showed the custom preset already selected. Without a translation, the button displayed the key `generator.kubejs.flat_hills`.
