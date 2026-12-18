---
title: Check an unregistered block event
topic_id: core.startup.block-hook-storage-data-unknown
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-data-unknown.example
section: Startup scripts
related:
  - core.startup.block-hook-storage-data-ticker
  - core.startup.block-hook-storage-data-unticked
  - core.startup.block-hook-storage-data-placer
  - core.startup.block-hook-storage-data-packet
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_unknown`. Right-click it while holding stone and check the server log.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_unknown with the settings below.
	event
		.create('kubejs:block_hook_storage_data_unknown')
		.blockEntity(info => {
			// info.eventHandler: event ID, callback. putInt: key, value.
			info.eventHandler(11, (entity, value) => entity.data.putInt('visits', value))
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Store the int or result in result.
			// be.triggerEvent: event ID, data. getIntOr: key, fallback.
			const result = String(be.triggerEvent(12, 7) + ' / ' + be.data.getIntOr('visits', 0))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Registers handler `11` and triggers `12`. The log shows `false / 0` because no handler ran and the read used its fallback value.
