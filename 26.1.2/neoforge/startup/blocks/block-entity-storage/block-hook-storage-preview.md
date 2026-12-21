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
  - core.startup.block-hook-energy-tx-extract-rollback
  - core.startup.block-hook-energy-tx-insert-rollback
  - core.startup.block-hook-energy-simulate
  - core.startup.block-hook-energy-preview
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_preview`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`inv.extractItem(slot, count, true)` returns a preview of the extracted stack. Read the original slot again to confirm the count.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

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

## What it does

Previews taking two sticks from six. The log shows `2 / 6` because simulation leaves the stack intact.
