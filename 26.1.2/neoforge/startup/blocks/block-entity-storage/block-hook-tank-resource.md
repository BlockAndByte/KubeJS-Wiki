---
title: Read the stored fluid resource
topic_id: core.startup.block-hook-tank-resource
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-tank-resource.example
section: Startup scripts
related:
  - core.startup.block-hook-tank-amount
  - core.startup.block-hook-storage-tx-stacks
  - core.startup.block-hook-energy-remove
  - core.startup.block-hook-tank-tx-extract-rollback
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_resource`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`tank.getResource(index).fluid` reads the fluid type in a compartment.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`info.fluidTank('tank', ['north'], 1000, 'minecraft:water')` ID, accessible sides, capacity, fluid filter.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_resource with the settings below.
	event
		.create('kubejs:block_hook_tank_resource')
		// ID, accessible sides, capacity, fluid filter.
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:water', 500)
			// Store the to string result in result.
			const result = String(tank.getResource(0).fluid.toString())
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Reads the fluid from the resource at index `0`. The log shows `minecraft:water`.
