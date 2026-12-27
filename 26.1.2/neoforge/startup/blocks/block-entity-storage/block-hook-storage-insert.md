---
title: Insert into attached storage
topic_id: core.startup.block-hook-storage-insert
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-insert.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-extract
  - core.startup.block-hook-energy-limit
  - core.startup.block-hook-energy-check
  - core.startup.block-hook-energy-read
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_insert`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_insert'` | Registry name for the new entry. |
| `blockEntity.callback` | `info => { … }` | Configures the block entity attached to this block. |
| `rightClick.callback` | `ctx => { … }` | Handles a right-click on the registered object. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'60x minecraft:stick'` | Item ID or stack used to create the stack. |

`inv.insertItem(slot, stack, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `0` | Inventory or equipment slot. |
| `stack` | `Item.of('6x minecraft:stick')` | Item stack to use. |
| `simulate` | `false` | When true, calculate the result without applying the change. |

`inv.insertItem(slot, stack, simulate)` returns the leftover stack. The second number in the log is the final slot count.

`inv.insertItem(0, Item.of('6x minecraft:stick'), false)` Index, stack, simulate only.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_insert with the settings below.
	event
		.create('kubejs:block_hook_storage_insert')
		// ID, accessible sides, columns, rows, item filter.
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Index, stack.
			inv.setStackInSlot(0, Item.of('60x minecraft:stick'))
			// Index, stack, simulate only.
			const rest = inv.insertItem(0, Item.of('6x minecraft:stick'), false)
			// Count the items in the first slot.
			const result = String(rest.getCount() + ' / ' + inv.getStackInSlot(0).getCount())
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_insert')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_insert').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Offers six sticks to a stack of 60. The log shows `2 / 64` for the remainder and final count.
