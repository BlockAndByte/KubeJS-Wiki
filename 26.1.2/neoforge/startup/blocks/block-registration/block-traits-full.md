---
title: Check collision with fullBlock disabled
topic_id: core.startup.block-traits-full
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-full.example
section: Startup scripts
related:
  - core.startup.block-traits-dry
  - core.startup.block-traits-solid
  - core.startup.block-traits-cutout
  - core.startup.block-traits-occlusion
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_full with the settings below.
	event.create('kubejs:block_traits_full').fullBlock(false)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_full'
		// Store the overworld result in level.
		const level = event.server.overworld()
		// Read pos for use below.
		const pos = BlockPos.ZERO
		// Store the block result in block.
		const block = Block.getBlock(id)
		// Store the default block state result in state.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-full ' + state.isCollisionShapeFullBlock(level, pos))
	} catch (e) {
		console.info('STARTFAIL block-traits-full ' + e)
	}
})
```

## What it does

Calling `fullBlock(false)` alone leaves the default collision shape a full cube. To change the shape, supply a [smaller box](block-traits-thin.md).
