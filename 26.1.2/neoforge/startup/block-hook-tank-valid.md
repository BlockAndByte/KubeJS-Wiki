---
title: Check a fluid filter
topic_id: core.startup.block-hook-tank-valid
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-tank-valid.example
section: Startup scripts
related:
  - core.startup.add-a-block-entity-energy-storage
  - core.startup.block-hook-energy-add
  - core.startup.block-hook-storage-filter
  - core.startup.block-hook-storage-tx-attached
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_valid`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_valid with the settings below.
	event
		.create('kubejs:block_hook_tank_valid')
		// ID, accessible sides, capacity, fluid filter.
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:water', 500)
			// Store the resource result in water.
			const water = tank.getResource(0)
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:lava', 500)
			// Store the resource result in lava.
			const lava = tank.getResource(0)
			// Store the is valid result in result.
			const result = String(
				lava.fluid.toString() +
					' / ' +
					// Slot, resource.
					tank.isValid(0, water) +
					' / ' +
					// Slot, resource.
					tank.isValid(0, lava)
			)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Checks water and lava against the water filter. The log shows `minecraft:lava / true / false`. Directly setting the fluid can bypass the filter, so check `isValid` before writing.
