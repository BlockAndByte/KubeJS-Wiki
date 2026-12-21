---
title: Check a block without waterlogging
topic_id: core.startup.block-traits-dry
kind: guide
folders:
  - server_scripts
  - startup_scripts
examples:
  - core.startup.block-traits-dry.example
section: Startup scripts
related:
  - core.startup.block-view
  - core.startup.block-tagboth
  - core.startup.block-traits-solid
  - core.startup.block-traits-full
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

## Syntax

The script omits `.waterlogged()` and checks `canBeWaterlogged()` on the builder. The opacity setting is independent of that check.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.opaque(true)`.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Block.getBlock(id)` Look up the block registered at startup.

## Examples

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_traits_dry with the settings below.
	event.create('kubejs:block_traits_dry').opaque(true)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../../../server/index.md) before restarting. Read the server log when the world loads.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	try {
		// Store the identifier for reuse below.
		const id = 'kubejs:block_traits_dry'
		// Use the Overworld for the state checks.
		const level = event.server.overworld()
		// Use the world origin as the sample position.
		const pos = BlockPos.ZERO
		// Look up the block registered at startup.
		const block = Block.getBlock(id)
		// Read the default state without placing the block.
		const state = block.defaultBlockState()
		console.info('block-traits-dry ' + block.blockBuilder.canBeWaterlogged())
	} catch (e) {
		console.info('STARTFAIL block-traits-dry ' + e)
	}
})
```

## What it does

The ordinary block builder reports `false` for waterlogging. Compare the [waterloggable block](block-traits-water.md).
