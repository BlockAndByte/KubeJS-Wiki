---
layout: wiki
title: "Deliver a block event locally"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_handler`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_handler with the settings below.
	event
		.create('kubejs:block_hook_storage_data_handler')
		.blockEntity(info => {
			info.eventHandler(11, (entity, value) => entity.data.putInt('visits', value))
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Store the int or result in result.
			const result = String(be.triggerEvent(11, 7) + ' / ' + be.data.getIntOr('visits', 0))
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Registers handler `11` and calls it directly with a value of `7`. The log shows `true / 7` because the handler ran and wrote the value to the block entity.
