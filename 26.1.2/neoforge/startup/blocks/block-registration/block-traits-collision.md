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

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.box(0, 0, 0, 16, 4, 16)`.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Block.getBlock(id)` Look up the block registered at startup.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_collision with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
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
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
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
