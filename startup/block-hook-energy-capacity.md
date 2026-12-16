---
layout: wiki
title: "Read energy capacity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_capacity`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_capacity with the settings below.
	event
		.create('kubejs:block_hook_energy_capacity')
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			// Store the capacity as long result in result.
			const result = String(battery.getCapacityAsLong())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Reads the configured capacity of `1000` even when the battery is empty.
