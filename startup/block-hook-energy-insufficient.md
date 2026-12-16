---
layout: wiki
title: "Check for insufficient energy"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_insufficient`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_insufficient with the settings below.
	event
		.create('kubejs:block_hook_energy_insufficient')
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.setEnergyStored(30)
			// Store the use energy result in used.
			const used = battery.useEnergy(50, false)
			// Store the energy stored result in result.
			const result = String(used + ' / ' + battery.getEnergyStored())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Requests 50 with only 30 stored. The log shows `false / 30` and no partial payment.
