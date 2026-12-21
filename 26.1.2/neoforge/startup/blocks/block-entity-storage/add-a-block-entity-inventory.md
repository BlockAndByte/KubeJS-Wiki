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

## What it does

Adds a two-slot inventory exposed on the top face. It accepts sticks and rejects feathers.
