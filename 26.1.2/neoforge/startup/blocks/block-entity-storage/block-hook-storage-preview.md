---
title: Simulate an attached extraction
topic_id: core.startup.block-hook-storage-preview
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-preview.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-simulate
  - core.startup.block-hook-energy-preview
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_preview`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id).blockEntity(callback).rightClick(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_hook_storage_preview'` | Registry name for the new entry. |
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

`inv.extractItem(slot, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `0` | Inventory or equipment slot. |
| `amount` | `2` | Maximum number of items requested from the slot. |
| `simulate` | `true` | When true, calculate the result without applying the change. |

`inv.extractItem(slot, count, true)` returns a preview of the extracted stack. Read the original slot again to confirm the count.

`info.inventory('garden', ['up'], 3, 2, 'minecraft:stick')` ID, accessible sides, columns, rows, item filter.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_preview with the settings below.
	event
		.create('kubejs:block_hook_storage_preview')
		// ID, accessible sides, columns, rows, item filter.
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Index, stack.
			inv.setStackInSlot(0, Item.of('6x minecraft:stick'))
			// Store the extract item result in taken.
			// Index, amount, simulate only.
			const taken = inv.extractItem(0, 2, true)
			// Count the items in the first slot.
			const result = String(taken.getCount() + ' / ' + inv.getStackInSlot(0).getCount())
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

### Example with optional settings

Replace `event.create('kubejs:block_hook_storage_preview')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_hook_storage_preview').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Previews taking two sticks from six. The log shows `2 / 6` because simulation leaves the stack intact.
