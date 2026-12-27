---
title: Add energy
topic_id: core.startup.block-hook-energy-add
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-energy-add.example
section: Startup scripts
related:
  - core.startup.add-a-block-entity-inventory
  - core.startup.add-a-block-entity-energy-storage
  - core.startup.block-hook-tank-valid
  - core.startup.block-hook-storage-filter
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_add`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_energy_add'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`battery.addEnergy(amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `200` | Energy offered to the storage. |
| `simulate` | `false` | When true, calculate the result without applying the change. |

The direct `addEnergy(amount, simulate)` call accepted 200 here.

`battery.addEnergy(200, false)` Amount, simulate only.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_add with the settings below.
	event
		.create('kubejs:block_hook_energy_add')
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
			const added = battery.addEnergy(200, false)
			// Store the energy stored result in result.
			const result = String(added + ' / ' + battery.energyStored)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_energy_add')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_energy_add').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Adds 200 to an empty battery. The log shows the accepted amount and final charge as `200 / 200`.
