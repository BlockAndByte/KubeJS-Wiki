---
layout: wiki
title: "Read block entity update data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_tag`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_tag with the settings below.
	event
		.create('kubejs:block_hook_storage_data_tag')
		.blockEntity(info => {
			info.enableSync()
			info.initialData({ visits: 7 })
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Store the to string result in result.
			const result = String(be.getUpdateTag(be.getLevel().registryAccess()).toString())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Enables synchronization and reads the update tag. The log shows `{data:{visits:7.0d}}`. The initial JavaScript number is stored as a double inside `data`.
