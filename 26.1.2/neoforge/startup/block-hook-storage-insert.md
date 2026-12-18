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

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_insert`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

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
			// Store the count result in result.
			const result = String(rest.getCount() + ' / ' + inv.getStackInSlot(0).getCount())
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Offers six sticks to a stack of 60. The log shows `2 / 64` for the remainder and final count.
