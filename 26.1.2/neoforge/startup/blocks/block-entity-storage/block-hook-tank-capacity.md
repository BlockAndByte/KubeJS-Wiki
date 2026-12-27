---
title: Read fluid capacity
topic_id: core.startup.block-hook-tank-capacity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-tank-capacity.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-amount
  - core.startup.block-hook-energy-capacity
  - core.startup.block-hook-storage-shape
  - core.startup.block-hook-tank-amount
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_capacity`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_tank_capacity'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`info.fluidTank(name, sides, capacity, fluid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'tank'` | Name used to access this tank on the block entity. |
| `sides` | `['north']` | Faces where the capability is available. |
| `capacity` | `1000` | Maximum amount the container holds. |
| `fluid` | `'minecraft:water'` | Fluid to use. |

`tank.getCapacityAsLong(index, resource)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Slot to inspect or change, starting at zero. |
| `resource` | `tank.getResource(0)` | Resource whose storage capacity is queried. |

`tank.getCapacityAsLong(index, resource)` reads capacity for the resource currently in compartment 0.

`info.fluidTank('tank', ['north'], 1000, 'minecraft:water')` ID, accessible sides, capacity, fluid filter.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_capacity with the settings below.
	event
		.create('kubejs:block_hook_tank_capacity')
		// ID, accessible sides, capacity, fluid filter.
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:water', 250)
			// Slot, resource.
			const result = String(tank.getCapacityAsLong(0, tank.getResource(0)))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_tank_capacity')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_tank_capacity').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Checks the capacity for water at index `0`. The result is `1000` mB even though only 250 mB is stored.
