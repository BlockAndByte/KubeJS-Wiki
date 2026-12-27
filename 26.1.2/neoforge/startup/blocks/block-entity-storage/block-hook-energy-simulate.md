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
  - core.startup.block-hook-storage-preview
  - core.startup.block-hook-energy-preview
  - core.startup.block-hook-storage-stack
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_simulate`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_energy_simulate'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`battery.addEnergy(amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `70` | Energy offered to the storage. |
| `simulate` | `true` | When true, calculate the result without applying the change. |

`addEnergy(amount, true)` previews how much would fit without changing the stored energy.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_simulate with the settings below.
	event
		.create('kubejs:block_hook_energy_simulate')
		// ID, accessible sides, capacity, max input, max output, automatic output.
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			battery.energyStored = 0
			// Store the add energy result in added.
			// Amount, simulate only.
			const added = battery.addEnergy(70, true)
			// Store the energy stored result in result.
			const result = String(added + ' / ' + battery.energyStored)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_energy_simulate')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_energy_simulate').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Simulates adding 70. The log shows `70 / 0` because the simulation leaves the battery empty.
