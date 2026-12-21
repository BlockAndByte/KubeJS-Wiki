---
title: Give a block a half-height collision box
topic_id: core.startup.block-traits-thin
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-thin.example
section: Startup scripts
related:
  - core.startup.block-conduction
  - core.startup.block-water
  - core.startup.block-traits-box
  - core.startup.block-spawns
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.fullBlock(false)`, `.box(0, 0, 0, 16, 8, 16)`.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`state.isCollisionShapeFullBlock(level, pos)` Level, block position.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_thin with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_traits_thin').fullBlock(false).box(0, 0, 0, 16, 8, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_thin'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-thin ' + state.isCollisionShapeFullBlock(level, pos))
	} catch (e) {
		console.info('STARTFAIL block-traits-thin ' + e)
	}
})
```

## What it does

Sets a box from Y = 0 to Y = 8. The resulting collision shape no longer fills the entire block.
