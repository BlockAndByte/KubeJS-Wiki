---
title: Set a property on placement
topic_id: core.startup.block-hook-placement
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-placement.example
section: Startup scripts
related:
  - core.startup.block-hook-position
  - core.startup.block-hook-random
  - core.startup.block-hook-bouncy
  - core.startup.block-hook-velocity
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Load the BlockStateProperties Java class.
	const P = Java.loadClass(
		'net.minecraft.world.level.block.state.properties.BlockStateProperties'
	)
	// Register kubejs:block_hook_placement with the settings below.
	event
		.create('kubejs:block_hook_placement')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => ctx.set(P.LIT, true))
})
```

## What it does

The default state had `lit` off and the placement state had it on.
