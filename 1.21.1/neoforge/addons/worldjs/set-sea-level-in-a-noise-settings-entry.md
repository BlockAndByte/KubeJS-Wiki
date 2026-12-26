---
title: "Set sea level in a noise settings entry"
topic_id: addon.worldjs.set-sea-level-in-a-noise-settings-entry
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.set-sea-level-in-a-noise-settings-entry.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_set-sea-level-in-a-noise-settings-entry.js`. Restart Minecraft.

## Syntax

`seaLevel(y)` sets the sea level for this entry. `noiseSettings(minY, height, horizontalSize, verticalSize)` sets its vertical bounds and cell sizes.

## Example

```javascript
// Register a noise settings entry for inspecting terrain options.
ServerEvents.registry('worldgen/noise_settings', event => {
	// Use Minecraft’s dummy settings as a source of test inputs.
	const settings = Java.loadClass('net.minecraft.world.level.levelgen.NoiseGeneratorSettings').dummy()
	// Register the settings under a new ID.
	event.create('kubejs:low_seas')
		// Set the minimum Y, total height, horizontal size and vertical size.
		.noiseSettings(-32, 192, 1, 2)
		// Set the default solid block and fluid.
		.defaults('minecraft:stone', 'minecraft:water')
		.noiseRouter(settings.noiseRouter())
		.surfaceRule(settings.surfaceRule())
		.addSpawnTarget(point => point.temperature(0.5))
		.seaLevel(42)
		.disableAquifers()
		.disableOreVeins()
		.disableMobGeneration()
		.useLegacyRandomSource()
})
```

## What it does

The saved settings had sea level 42, minimum Y −32 and height 192. Aquifers, ore veins and generation-time mob spawning were disabled. The dummy noise router is for checking the settings only. This does not change the current world.
