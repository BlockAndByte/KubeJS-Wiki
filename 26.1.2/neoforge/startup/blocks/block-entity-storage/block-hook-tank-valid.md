---
title: Check a fluid filter
topic_id: core.startup.block-hook-tank-valid
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-tank-valid.example
section: Startup scripts
related:
  - core.startup.add-a-block-entity-energy-storage
  - core.startup.block-hook-energy-add
  - core.startup.block-hook-storage-filter
  - core.startup.block-hook-storage-tx-attached
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_valid`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_tank_valid'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`info.fluidTank(name, sides, capacity, fluid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'tank'` | Name used to access this tank on the block entity. |
| `sides` | `['north']` | Faces where the capability is available. |
| `capacity` | `1000` | Maximum amount the container holds. |
| `fluid` | `'minecraft:water'` | Fluid to use. |

`tank.isValid(index, resource)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Position in the collection. |
| `resource` | `water` | Resource to test against the storage rules. |

Use `tank.isValid(index, resource)` to check the filter before assigning a fluid directly.

`info.fluidTank('tank', ['north'], 1000, 'minecraft:water')` ID, accessible sides, capacity, fluid filter.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_valid with the settings below.
	event
		.create('kubejs:block_hook_tank_valid')
		// ID, accessible sides, capacity, fluid filter.
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:water', 500)
			// Read the fluid resource in the first tank slot.
			const water = tank.getResource(0)
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:lava', 500)
			// Read the fluid resource in the first tank slot.
			const lava = tank.getResource(0)
			// Store the is valid result in result.
			const result = String(
				lava.fluid.toString() +
					' / ' +
					// Slot, resource.
					tank.isValid(0, water) +
					' / ' +
					// Slot, resource.
					tank.isValid(0, lava)
			)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_tank_valid')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_tank_valid').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Checks water and lava against the water filter. The log shows `minecraft:lava / true / false`. Directly setting the fluid can bypass the filter, so check `isValid` before writing.
