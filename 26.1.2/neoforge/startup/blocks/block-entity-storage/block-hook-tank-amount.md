---
title: Read the fluid amount
topic_id: core.startup.block-hook-tank-amount
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-tank-amount.example
section: Startup scripts
related:
  - core.startup.block-hook-tank-capacity
  - core.startup.block-hook-storage-shape
  - core.startup.block-hook-storage-tx-stacks
  - core.startup.block-hook-tank-resource
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_amount`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_tank_amount'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`info.fluidTank(name, sides, capacity, fluid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'tank'` | Name used to access this tank on the block entity. |
| `sides` | `['north']` | Faces where the capability is available. |
| `capacity` | `1000` | Maximum amount the container holds. |
| `fluid` | `'minecraft:water'` | Fluid to use. |

`info.fluidTank('tank', ['north'], 1000, 'minecraft:water')` ID, accessible sides, capacity, fluid filter.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_amount with the settings below.
	event
		.create('kubejs:block_hook_tank_amount')
		// ID, accessible sides, capacity, fluid filter.
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:water', 475)
			// Store the amount as long result in result.
			const result = String(tank.getAmountAsLong(0))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_tank_amount')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_tank_amount').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Reads the water amount at index `0` as a long integer. The log shows `475` mB.
