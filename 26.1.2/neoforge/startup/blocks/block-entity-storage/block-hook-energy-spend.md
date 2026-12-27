---
title: Consume stored energy
topic_id: core.startup.block-hook-energy-spend
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-energy-spend.example
section: Startup scripts
related:
  - core.startup.block-hook-tank-size
  - core.startup.block-hook-storage-extract
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_spend`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_energy_spend'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`battery.useEnergy(amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `50` | Energy requested from storage. |
| `simulate` | `false` | When true, calculate the result without applying the change. |

`useEnergy(amount, false)` spends the requested amount if enough energy is available.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_spend with the settings below.
	event
		.create('kubejs:block_hook_energy_spend')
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
			const used = battery.useEnergy(50, false)
			// Store the energy stored result in result.
			const result = String(used + ' / ' + battery.energyStored)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_energy_spend')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_energy_spend').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Spends 50 from 250. The log shows `true / 200`.
