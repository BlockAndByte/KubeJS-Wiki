---
title: Preview energy consumption
topic_id: core.startup.block-hook-energy-check
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-energy-check.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-limit
  - core.startup.block-hook-storage-insert
  - core.startup.block-hook-energy-read
  - core.startup.block-hook-tank-read
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_check`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`useEnergy(amount, true)` checks whether the full cost can be paid without spending it.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_check with the settings below.
	event
		.create('kubejs:block_hook_energy_check')
		// ID, accessible sides, capacity, max input, max output, automatic output.
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.energyStored = 250
			// Store the use energy result in used.
			// Amount, simulate only.
			const used = battery.useEnergy(50, true)
			// Store the energy stored result in result.
			const result = String(used + ' / ' + battery.energyStored)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Checks whether the battery can supply 50. Simulation returns `true` and leaves all 250 stored.
