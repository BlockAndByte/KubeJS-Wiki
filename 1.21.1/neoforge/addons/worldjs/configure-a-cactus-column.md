---
title: "Configure a cactus column"
topic_id: addon.worldjs.configure-a-cactus-column
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.configure-a-cactus-column.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_configure-a-cactus-column.js`. Restart Minecraft.

## Syntax

`layer(height, state)` specifies a layer in the column. `allowedPlacement(predicate)` limits where it may be placed.

## Example

```javascript
// Define a two-block cactus column.
ServerEvents.registry('worldgen/configured_feature', event => {
	// Use the block column feature type with a new ID.
	event.create('kubejs:sample_block_column', 'block_column')
		.direction('up')
		.allowedPlacement(Java.loadClass('net.minecraft.world.level.levelgen.blockpredicates.BlockPredicate').ONLY_IN_AIR_PREDICATE)
		// Supply the layer height and block state.
		.layer(2, 'minecraft:cactus')
		.prioritizeTip()
})
```

## What it does

The configuration stored an upward column with a cactus layer of height two and an air placement test. The check reads back the registered configuration. Placing it in a biome is a separate step.
