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

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_limit`. Right-click it while holding stone and check the server log.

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

## What it does

Reads the slot limit of `99`. Individual items can have a lower stack limit. Sticks stack to 64 in the insertion example.
