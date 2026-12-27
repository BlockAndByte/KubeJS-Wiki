---
title: Read an attached slot limit
topic_id: core.startup.block-hook-storage-limit
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-limit.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-read
  - core.startup.block-hook-tank-read
  - core.startup.block-hook-energy-amount
  - core.startup.block-hook-energy-capacity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_limit`. Right-click it while holding stone and check the server log.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_limit'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`inv.getSlotLimit(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Slot to inspect or change, starting at zero. |

`inv.getSlotLimit(index)` reports the slot limit. The item’s own stack limit can be lower.

`inv.getSlotLimit(0)` Store the slot limit result in result.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_limit with the settings below.
	event
		.create('kubejs:block_hook_storage_limit')
		// ID, accessible sides, columns, rows, item filter.
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Store the slot limit result in result.
			const result = String(inv.getSlotLimit(0))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_limit')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_limit').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Reads the slot limit of `99`. Individual items can have a lower stack limit. Sticks stack to 64 in the insertion example.
