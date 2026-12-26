---
title: "Define a flat sandstone world preset"
topic_id: addon.worldjs.define-a-flat-sandstone-world-preset
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.define-a-flat-sandstone-world-preset.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_define-a-flat-sandstone-world-preset.js`. Restart Minecraft.

## Syntax

`event.create(id).addToNormalPresetList().withDimension(id, type, generator, configure)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:sample_preset'` | Registry name for the new entry. |
| `withDimension.id` | `'minecraft:overworld'` | Identifies the entry. |
| `type` | `'minecraft:overworld'` | Dimension type that supplies the world’s settings. |
| `generator` | `'minecraft:flat'` | World generator used for this dimension. |
| `configure` | `flat => { … }` | Configures the generator for the new dimension. |

`flat.addLayer(height, block)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `height` | `1` | Thickness of this layer in blocks. |
| `block` | `'minecraft:bedrock'` | Block to use. |

`withDimension(id, type, generator, configure)` defines one dimension of a preset. `addLayer(height, block)` adds a layer above the previous one.

## Example

```javascript
// Register a flat world preset.
ServerEvents.registry('worldgen/world_preset', event => {
	// Add the preset to the normal list.
	event.create('kubejs:sample_preset').addToNormalPresetList()
		// Supply the dimension ID, dimension type, generator type and setup callback.
		.withDimension('minecraft:overworld', 'minecraft:overworld', 'minecraft:flat', flat => {
			flat.biome('minecraft:desert')
			// Supply the layer thickness and block, starting at the bottom.
			flat.addLayer(1, 'minecraft:bedrock')
			// Add sixty blocks of sandstone above the bedrock.
			flat.addLayer(60, 'minecraft:sandstone')
			flat.structureOverrides(['minecraft:villages'])
			flat.withLavaLakes()
			flat.withBiomeFeatures()
		})
})
```

## What it does

The preset specified one bedrock layer below 60 sandstone layers in a desert biome. The settings included villages, lakes and biome decoration. This checks the registered preset only.
