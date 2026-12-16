---
layout: wiki
title: "Read a block name on the server"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_named`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_data_named with the settings below.
	event
		.create('kubejs:block_hook_storage_data_named')
		.displayName(Text.of('Garden Box'))
		.blockEntity(info => {
			info.initialData({})
		})
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Store the string result in result.
			const result = String(be.getBlockState().getBlock().getName().getString())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Sets the display name to Garden Box. Reading the name on the isolated test server returned the translation key `block.kubejs.block_hook_storage_data_named`. The client display has not been checked.
