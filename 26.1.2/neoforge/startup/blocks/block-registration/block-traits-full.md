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

## Syntax

The server check calls `state.isCollisionShapeFullBlock(level, pos)` to measure the result of changing the builder flag alone.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.fullBlock(false)`.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`state.isCollisionShapeFullBlock(level, pos)` Level, block position.

## Examples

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
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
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
