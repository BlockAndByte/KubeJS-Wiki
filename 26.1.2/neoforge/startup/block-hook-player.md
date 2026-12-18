---
title: Check for a placing player
topic_id: core.startup.block-hook-player
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-player.example
section: Startup scripts
related:
  - core.startup.block-hook-mirror
  - core.startup.block-hook-property
  - core.startup.block-hook-fluid
  - core.startup.block-hook-secondary
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Load the BlockStateProperties Java class.
	const P = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockStateProperties'
	)
	// Register kubejs:block_hook_player with the settings below.
	event
		.create('kubejs:block_hook_player')
		.property(P.LIT)
		// Property, new value.
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			// Property, new value.
			if (ctx.player != null && ctx.level != null) ctx.set(P.LIT, true)
		})
})
```

## What it does

The placement context supplied a player and a level. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.
