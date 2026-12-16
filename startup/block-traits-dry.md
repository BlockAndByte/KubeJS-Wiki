---
layout: wiki
title: "Check a block without waterlogging"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_dry with the settings below.
	event.create('kubejs:block_traits_dry').opaque(true)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_dry'
		// Store the overworld result in level.
		const level = event.server.overworld()
		// Read pos for use below.
		const pos = BlockPos.ZERO
		// Store the block result in block.
		const block = Block.getBlock(id)
		// Store the default block state result in state.
		const state = block.defaultBlockState()
		console.info('block-traits-dry ' + block.getBlockBuilder().canBeWaterlogged())
	} catch (e) {
		console.info('STARTFAIL block-traits-dry ' + e)
	}
})
```

## What it does

The ordinary block builder reports `false` for waterlogging. Compare the [waterloggable block](block-traits-water.md).
