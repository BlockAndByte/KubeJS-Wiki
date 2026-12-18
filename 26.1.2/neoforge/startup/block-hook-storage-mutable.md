---
title: Check whether storage is mutable
topic_id: core.startup.block-hook-storage-mutable
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-mutable.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-tx-attached
  - core.startup.block-hook-energy-insufficient
  - core.startup.block-hook-tank-tx-extract
  - core.startup.block-hook-tank-tx-insert
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_mutable`. Right-click it while holding stone and check the server log.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_mutable with the settings below.
	event
		.create('kubejs:block_hook_storage_mutable')
		// ID, accessible sides, columns, rows, item filter.
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Store the is mutable result in result.
			const result = String(inv.mutable)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Checks whether the inventory wrapper is mutable. This inventory returns `true`.
