---
title: Check an inventory attachment filter
topic_id: core.startup.block-hook-storage-filter
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-filter.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-add
  - core.startup.block-hook-tank-valid
  - core.startup.block-hook-storage-tx-attached
  - core.startup.block-hook-energy-insufficient
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_filter`. Right-click it while holding stone and check the server log.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_filter with the settings below.
	event
		.create('kubejs:block_hook_storage_filter')
		// ID, accessible sides, columns, rows, item filter.
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Store the of result in result.
			const result = String(
				// Index, stack.
				inv.isItemValid(0, Item.of('minecraft:stick')) +
					' / ' +
					// Index, stack.
					inv.isItemValid(0, Item.of('minecraft:stone'))
			)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Checks sticks and stone against the first slot’s filter. The log shows `true / false`.
