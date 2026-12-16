---
layout: wiki
title: "Read energy as a long"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_amount`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_amount with the settings below.
	event
		.create('kubejs:block_hook_energy_amount')
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.setEnergyStored(350)
			// Store the amount as long result in result.
			const result = String(battery.getAmountAsLong())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Reads the current charge as a long integer. The log shows `350`.
