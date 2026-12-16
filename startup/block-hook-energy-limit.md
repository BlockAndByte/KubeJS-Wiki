---
layout: wiki
title: "Fill a nearly full battery"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_limit`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_limit with the settings below.
	event
		.create('kubejs:block_hook_energy_limit')
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.setEnergyStored(970)
			// Store the add energy result in added.
			const added = battery.addEnergy(70, false)
			// Store the energy stored result in result.
			const result = String(added + ' / ' + battery.getEnergyStored())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Offers 70 with only 30 free. The battery accepts 30 and reaches its capacity of 1000.
