---
title: "Place a feature only in air"
topic_id: addon.worldjs.place-a-feature-only-in-air
kind: guide
addon_id: worldjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.worldjs.place-a-feature-only-in-air.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/startup_scripts/worldjs_place-a-feature-only-in-air.js`. Restart Minecraft.

## Syntax

`placeFunction(callback)` receives the level, generator, random source and origin. Return whether placement succeeded.

## Example

```javascript
// Define a feature that places one stone marker in air.
StartupEvents.registry('worldgen/feature', event => {
	// Register the feature under its own ID.
	event.create('kubejs:stone_marker')
		// Receive the level, chunk generator, random source and target position.
		.placeFunction((level, generator, random, origin) => {
			if (!level.getBlockState(origin).isAir()) return false
			// Read the vanilla stone block state.
			const stone = Java.loadClass('net.minecraft.world.level.block.Blocks').STONE.defaultBlockState()
			// Set the target position, replacement state and client update flag.
			return level.setBlock(origin, stone, 2)
		})
})
```

## What it does

The first call placed stone in air and returned true. The next call at the same position returned false. Registering the feature alone does not schedule it in a biome.
