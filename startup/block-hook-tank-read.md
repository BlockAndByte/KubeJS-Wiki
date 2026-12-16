---
layout: wiki
title: "Read a fluid tank"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_read`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_read with the settings below.
	event
		.create('kubejs:block_hook_tank_read')
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			tank.setFluid(Fluid.of('minecraft:water', 250))
			// Store the amount result in result.
			const result = String(tank.getFluid().getAmount())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Sets the tank to 250 mB of water and reads `250` from the fluid stack.
