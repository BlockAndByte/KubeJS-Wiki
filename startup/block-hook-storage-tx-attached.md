---
layout: wiki
title: "Check for block entity attachments"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_tx_attached`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_tx_attached with the settings below.
	event
		.create('kubejs:block_hook_storage_tx_attached')
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Read info for use below.
			const info = be.info
			// Store the has any attachments result in result.
			const result = String(info.hasAnyAttachments())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Checks the block entity configuration. The attached inventory makes `hasAnyAttachments()` return `true`.
