---
layout: wiki
title: "Read fluid capacity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_capacity`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_capacity with the settings below.
	event
		.create('kubejs:block_hook_tank_capacity')
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			tank.setFluid(Fluid.of('minecraft:water', 250))
			// Store the resource result in result.
			const result = String(tank.getCapacityAsLong(0, tank.getResource(0)))
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Checks the capacity for water at index `0`. The result is `1000` mB even though only 250 mB is stored.
