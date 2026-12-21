---
title: Simulate energy removal
topic_id: core.startup.block-hook-energy-preview
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-energy-preview.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-preview
  - core.startup.block-hook-energy-simulate
  - core.startup.block-hook-storage-stack
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_preview`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`removeEnergy(amount, true)` previews how much could be taken without changing the stored energy.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_preview with the settings below.
	event
		.create('kubejs:block_hook_energy_preview')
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
			const removed = battery.removeEnergy(70, true)
			// Store the energy stored result in result.
			const result = String(removed + ' / ' + battery.energyStored)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Previews removing 70 from 250. The log shows `70 / 250` and the battery keeps its charge.
