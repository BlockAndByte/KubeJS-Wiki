---
title: Check a full opaque block
topic_id: core.startup.block-traits-solid
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-solid.example
section: Startup scripts
related:
  - core.startup.block-tagboth
  - core.startup.block-traits-dry
  - core.startup.block-traits-full
  - core.startup.block-traits-cutout
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_solid with the settings below.
	event.create('kubejs:block_traits_solid').fullBlock(true).opaque(true)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_solid'
		// Store the overworld result in level.
		const level = event.server.overworld()
		// Read pos for use below.
		const pos = BlockPos.ZERO
		// Store the block result in block.
		const block = Block.getBlock(id)
		// Store the default block state result in state.
		const state = block.defaultBlockState()
		console.info(
			'block-traits-solid ' +
				// Level, block position.
				(state.canOcclude() + ' / ' + state.isCollisionShapeFullBlock(level, pos))
		)
	} catch (e) {
		console.info('STARTFAIL block-traits-solid ' + e)
	}
})
```

## What it does

The default state reports both occlusion and a full collision cube. The two `true` values appear in that order.
