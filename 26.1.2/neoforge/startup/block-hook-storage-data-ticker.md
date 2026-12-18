---
title: Check a block entity ticker
topic_id: core.startup.block-hook-storage-data-ticker
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-ticker.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-unticked
  - core.startup.block-hook-storage-data-unknown
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_ticker`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_ticker with the settings below.
	event
		.create('kubejs:block_hook_storage_data_ticker')
		.blockEntity(info => {
			info.ticking()
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Store the type result in result.
			const result = String(be.blockState.getTicker(be.level, be.type) != null)
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Enables ticking and asks the block state for its server ticker. The log shows `true` for a non-null ticker. This check does not measure tick intervals.
