---
title: Write and read an attached slot
topic_id: core.startup.block-hook-storage-stack
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-storage-stack.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-simulate
  - core.startup.block-hook-energy-preview
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_stack`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_storage_stack with the settings below.
	event
		.create('kubejs:block_hook_storage_stack')
		// ID, accessible sides, columns, rows, item filter.
		.blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up garden in be.inventoryWrappers.
			const inv = be.inventoryWrappers.get('garden')
			// Index, stack.
			inv.setStackInSlot(0, Item.of('3x minecraft:stick'))
			// Store the count result in result.
			const result = String(inv.getStackInSlot(0).getCount())
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Writes three sticks to slot `0` and reads back a count of `3`.
