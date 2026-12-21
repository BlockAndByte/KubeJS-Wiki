---
title: Measure a half-height outline
topic_id: core.startup.block-traits-box
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-box.example
section: Startup scripts
related:
  - core.startup.block-water
  - core.startup.block-traits-thin
  - core.startup.block-spawns
  - core.startup.block-traits-collision
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.box(0, 0, 0, 16, 8, 16)`.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`event.server.overworld()` Returns the server’s Overworld.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_box with the settings below.
	// Minimum X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_traits_box').box(0, 0, 0, 16, 8, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_box'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		// Level, block position.
		console.info('block-traits-box ' + state.getShape(level, pos).bounds().maxY)
	} catch (e) {
		console.info('STARTFAIL block-traits-box ' + e)
	}
})
```

## What it does

A box ending at Y = 8 in the 16-unit model spans half a block. The maximum Y coordinate of the outline is `0.5`.
