---
title: Check cutout block behavior
topic_id: core.startup.block-traits-cutout
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-cutout.example
section: Startup scripts
related:
  - core.startup.block-traits-solid
  - core.startup.block-traits-full
  - core.startup.block-traits-occlusion
  - core.startup.block-traits-empty
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_cutout with the settings below.
	event.create('kubejs:block_traits_cutout').defaultCutout()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_cutout'
		// Store the overworld result in level.
		const level = event.server.overworld()
		// Read pos for use below.
		const pos = BlockPos.ZERO
		// Store the block result in block.
		const block = Block.getBlock(id)
		// Store the default block state result in state.
		const state = block.defaultBlockState()
		console.info(
			'block-traits-cutout ' +
				// Level, block position.
				(state.isSuffocating(level, pos) +
					' / ' +
					// Level, block position.
					state.isViewBlocking(level, pos) +
					' / ' +
					// Level, block position.
					state.isRedstoneConductor(level, pos))
		)
	} catch (e) {
		console.info('STARTFAIL block-traits-cutout ' + e)
	}
})
```

## What it does

The cutout preset disables suffocation, view blocking and redstone conduction in this state. Compare the [plain block](block-traits-plain.md). These are server checks, not a rendering test.
