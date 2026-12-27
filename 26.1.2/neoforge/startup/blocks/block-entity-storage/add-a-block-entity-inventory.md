---
title: Add a block entity inventory
topic_id: core.startup.add-a-block-entity-inventory
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-a-block-entity-inventory.example
section: Startup scripts
related:
  - core.startup.add-a-block-entity-fluid-tank
  - core.startup.add-a-block-entity-energy-storage
  - core.startup.block-hook-energy-add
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
| `id` | `'kubejs:add_a_block_entity_inventory'` | Registry name for the new entry. |
| `callback` | `info => { … }` | Configures the block entity attached to this block. |

`info.inventory(name, faces, columns, rows, filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'storage'` | Name used to identify the entry. |
| `faces` | `['up']` | Block faces that provide access. |
| `columns` | `2` | Number of columns in the grid. |
| `rows` | `1` | Number of slot rows in the inventory. |
| `filter` | `'minecraft:stick'` | Limits which entries the call affects. |

`info.inventory('storage', ['up'], 2, 1, 'minecraft:stick')` ID, accessible sides, columns, rows, item filter.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:add_a_block_entity_inventory with the settings below.
	event.create('kubejs:add_a_block_entity_inventory').blockEntity(info => {
		// ID, accessible sides, columns, rows, item filter.
		info.inventory('storage', ['up'], 2, 1, 'minecraft:stick')
	})
})
```

### Example with optional settings

Replace `event.create('kubejs:add_a_block_entity_inventory')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:add_a_block_entity_inventory').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Adds a two-slot inventory exposed on the top face. It accepts sticks and rejects feathers.
