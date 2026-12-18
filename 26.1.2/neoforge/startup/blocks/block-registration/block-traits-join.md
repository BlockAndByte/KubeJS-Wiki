---
title: Combine two separate outline boxes
topic_id: core.startup.block-traits-join
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-join.example
section: Startup scripts
related:
  - core.startup.block-dynamic-map
  - core.startup.block-instrument
  - core.startup.block-item
  - core.startup.block-copy
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_join with the settings below.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_traits_join').box(0, 0, 0, 4, 16, 4).box(12, 0, 12, 16, 16, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_join'
		// Store the overworld result in level.
		const level = event.server.overworld()
		// Read pos for use below.
		const pos = BlockPos.ZERO
		// Store the block result in block.
		const block = Block.getBlock(id)
		// Store the default block state result in state.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-join ' + state.getShape(level, pos).toAabbs().size())
	} catch (e) {
		console.info('STARTFAIL block-traits-join ' + e)
	}
})
```

## What it does

Places two narrow posts at opposite corners. The outline contains two separate boxes.
