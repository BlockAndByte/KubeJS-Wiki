---
title: Read the collision height of a low block
topic_id: core.startup.block-traits-collision
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-collision.example
section: Startup scripts
related:
  - core.startup.block-traits-box
  - core.startup.block-spawns
  - core.startup.block-traits-plain
  - core.startup.register-a-light-emitting-block
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_collision with the settings below.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_traits_collision').box(0, 0, 0, 16, 4, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_collision'
		// Store the overworld result in level.
		const level = event.server.overworld()
		// Read pos for use below.
		const pos = BlockPos.ZERO
		// Store the block result in block.
		const block = Block.getBlock(id)
		// Store the default block state result in state.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-collision ' + state.getCollisionShape(level, pos).bounds().maxY)
	} catch (e) {
		console.info('STARTFAIL block-traits-collision ' + e)
	}
})
```

## What it does

A four-unit-high box produces a collision shape whose upper face is a quarter of a block above its base.
