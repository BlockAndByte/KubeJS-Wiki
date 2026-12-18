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

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_shape`. Right-click it while holding stone and check the server log.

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
			// Store the join result in result.
			const result = String([inv.width, inv.height, inv.slots].join(' / '))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Reads width, height and slot count. Three columns and two rows give `3 / 2 / 6`.
