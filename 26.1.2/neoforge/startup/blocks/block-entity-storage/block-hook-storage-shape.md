---
title: Read storage dimensions
topic_id: core.startup.block-hook-storage-shape
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-shape.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-capacity
  - core.startup.block-hook-tank-capacity
  - core.startup.block-hook-tank-amount
  - core.startup.block-hook-storage-tx-stacks
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_shape`. Right-click it while holding stone and check the server log.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_shape'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`info.inventory(name, faces, columns, rows, filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'garden'` | Name used to identify the entry. |
| `faces` | `['up']` | Block faces that provide access. |
| `columns` | `3` | Number of columns in the grid. |
| `rows` | `2` | Number of slot rows in the inventory. |
| `filter` | `'minecraft:stick'` | Limits which entries the call affects. |

`info.inventory('garden', ['up'], 3, 2, 'minecraft:stick')` ID, accessible sides, columns, rows, item filter.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_shape with the settings below.
	event
		.create('kubejs:block_hook_storage_shape')
		// ID, accessible sides, columns, rows, item filter.
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Format the inventory width, height and slot count.
			const result = String([inv.width, inv.height, inv.slots].join(' / '))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_shape')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_shape').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Reads width, height and slot count. Three columns and two rows give `3 / 2 / 6`.
