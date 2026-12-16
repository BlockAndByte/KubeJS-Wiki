---
layout: wiki
title: "Count fluid compartments"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_size`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_size with the settings below.
	event
		.create('kubejs:block_hook_tank_size')
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Store the size result in result.
			const result = String(tank.size())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Counts the tank compartments. This tank has one, at index `0`.
