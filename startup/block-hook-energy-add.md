---
layout: wiki
title: "Add energy"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_add`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_add with the settings below.
	event
		.create('kubejs:block_hook_energy_add')
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.setEnergyStored(0)
			// Store the add energy result in added.
			const added = battery.addEnergy(200, false)
			// Store the energy stored result in result.
			const result = String(added + ' / ' + battery.getEnergyStored())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Adds 200 to an empty battery. The log shows the accepted amount and final charge as `200 / 200`.
