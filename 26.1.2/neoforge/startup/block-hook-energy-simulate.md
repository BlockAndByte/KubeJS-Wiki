---
title: Simulate an energy deposit
topic_id: core.startup.block-hook-energy-simulate
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-energy-simulate.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-tx-insert-rollback
  - core.startup.block-hook-storage-preview
  - core.startup.block-hook-energy-preview
  - core.startup.block-hook-storage-stack
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_simulate`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_simulate with the settings below.
	event
		.create('kubejs:block_hook_energy_simulate')
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.energyStored = 0
			// Store the add energy result in added.
			const added = battery.addEnergy(70, true)
			// Store the energy stored result in result.
			const result = String(added + ' / ' + battery.energyStored)
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Simulates adding 70. The log shows `70 / 0` because the simulation leaves the battery empty.
