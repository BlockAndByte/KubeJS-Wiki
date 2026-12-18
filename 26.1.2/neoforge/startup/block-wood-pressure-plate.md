---
title: Use oak behavior for a pressure plate
topic_id: core.startup.block-wood-pressure-plate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-wood-pressure-plate.example
section: Startup scripts
related:
  - core.startup.block-no-sound
  - core.startup.block-wood-button
  - core.startup.block-sand-sound
  - core.startup.block-stone-sound
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_wood_pressure_plate with the settings below.
	event
		.create('kubejs:block_wood_pressure_plate', 'pressure_plate')
		.behaviour(
			Java.loadClass('net.minecraft.world.level.block.state.properties.BlockSetType').OAK
		)
})
```

## What it does

The registered pressure plate uses `minecraft:block.wood.break` with the oak block set.
