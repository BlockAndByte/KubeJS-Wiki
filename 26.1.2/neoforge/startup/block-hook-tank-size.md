---
title: Count fluid compartments
topic_id: core.startup.block-hook-tank-size
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-tank-size.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-tx-insert
  - core.startup.block-hook-energy-spend
  - core.startup.block-hook-storage-extract
  - core.startup.block-hook-energy-limit
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_size`. Right-click it while holding stone and check the server log.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_size with the settings below.
	event
		.create('kubejs:block_hook_tank_size')
		// ID, accessible sides, capacity, fluid filter.
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Store the size result in result.
			const result = String(tank.size())
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Counts the tank compartments. This tank has one, at index `0`.
