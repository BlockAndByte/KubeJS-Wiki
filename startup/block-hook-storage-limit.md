---
layout: wiki
title: "Read an attached slot limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_limit`. Right-click it while holding stone and check the server log.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_limit with the settings below.
	event
		.create('kubejs:block_hook_storage_limit')
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Store the slot limit result in result.
			const result = String(inv.getSlotLimit(0))
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Reads the slot limit of `99`. Individual items can have a lower stack limit. Sticks stack to 64 in the insertion example.
