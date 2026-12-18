---
title: Check the wooden door type
topic_id: core.startup.block-traits-wood
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-wood.example
section: Startup scripts
related:
  - core.startup.block-traits-water
  - core.startup.block-traits-opaque
  - core.startup.block-traits-translucent
  - core.startup.block-gate
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_wood with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_traits_wood', 'door').wooden()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_wood'
		// Store the overworld result in level.
		const level = event.server.overworld()
		// Read pos for use below.
		const pos = BlockPos.ZERO
		// Store the block result in block.
		const block = Block.getBlock(id)
		// Store the default block state result in state.
		const state = block.defaultBlockState()
		console.info('block-traits-wood ' + block.type().name())
	} catch (e) {
		console.info('STARTFAIL block-traits-wood ' + e)
	}
})
```

## What it does

Registers a door with `wooden()` and reads its block set type. The server reports `oak`.
