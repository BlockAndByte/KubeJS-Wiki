---
title: Add a block entity fluid tank
topic_id: core.startup.add-a-block-entity-fluid-tank
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-a-block-entity-fluid-tank.example
section: Startup scripts
related:
  - core.startup.add-a-block-entity-inventory
  - core.startup.add-a-block-entity-energy-storage
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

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
	// Register kubejs:add_a_block_entity_fluid_tank with the settings below.
	event.create('kubejs:add_a_block_entity_fluid_tank').blockEntity(info => {
		// ID, accessible sides, capacity, fluid filter.
		info.fluidTank('tank', ['north'], 1000, 'minecraft:water')
		info.rightClickFillsTank('tank')
	})
})
```

## What it does

Exposes a north-facing tank that accepts up to 1,000 mB of water and rejects lava. Right-click the block with a water bucket to fill the tank and receive an empty bucket.
