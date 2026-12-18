---
title: Check for a missing block placer
topic_id: core.startup.block-hook-storage-data-placer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-placer.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-unticked
  - core.startup.block-hook-storage-data-unknown
  - core.startup.block-hook-storage-data-packet
  - core.startup.block-hook-storage-data-handler
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_placer`. Right-click it while holding stone and check the server log.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_placer with the settings below.
	event
		.create('kubejs:block_hook_storage_data_placer')
		.blockEntity(info => {
			info.initialData({})
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Store the placer result in result.
			const result = String(be.placer == null)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Checks whether a block placed without a player has a placer. The log shows `true` for the null check. Use this guard before reading player properties.
