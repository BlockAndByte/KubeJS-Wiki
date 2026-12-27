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

`event.create(id).blockEntity(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:add_a_block_entity_fluid_tank'` | Registry name for the new entry. |
| `callback` | `info => { … }` | Configures the block entity attached to this block. |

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
	// Register kubejs:add_a_block_entity_fluid_tank with the settings below.
	event.create('kubejs:add_a_block_entity_fluid_tank').blockEntity(info => {
		// ID, accessible sides, capacity, fluid filter.
		info.fluidTank('tank', ['north'], 1000, 'minecraft:water')
		info.rightClickFillsTank('tank')
	})
})
```

### Example with optional settings

Replace `event.create('kubejs:add_a_block_entity_fluid_tank')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:add_a_block_entity_fluid_tank').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Exposes a north-facing tank that accepts up to 1,000 mB of water and rejects lava. Right-click the block with a water bucket to fill the tank and receive an empty bucket.
