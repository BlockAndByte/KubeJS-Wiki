---
title: Remove energy
topic_id: core.startup.block-hook-energy-remove
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-energy-remove.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-tx-stacks
  - core.startup.block-hook-tank-resource
  - core.startup.block-hook-tank-tx-extract-rollback
  - core.startup.block-hook-tank-tx-insert-rollback
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_remove`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

The direct `removeEnergy(amount, simulate)` call removed 150 here. Compare [transactional extraction](block-hook-energy-tx-extract.md), which was capped at 80.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`battery.removeEnergy(150, false)` Amount, simulate only.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_remove with the settings below.
	event
		.create('kubejs:block_hook_energy_remove')
		// ID, accessible sides, capacity, max input, max output, automatic output.
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.energyStored = 250
			// Store the remove energy result in removed.
			// Amount, simulate only.
			const removed = battery.removeEnergy(150, false)
			// Store the energy stored result in result.
			const result = String(removed + ' / ' + battery.energyStored)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Removes 150 from 250. The log shows `150 / 100` for the amount removed and the remaining charge.
