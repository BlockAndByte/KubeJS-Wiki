---
layout: wiki
title: "Check for water during placement"
section: Startup scripts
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
	// Register kubejs:block_hook_fluid with the settings below.
	event
		.create('kubejs:block_hook_fluid')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			if (!ctx.isInWater() && ctx.getFluidStateAtClickedPos().isEmpty()) ctx.set(P.LIT, true)
		})
})
```

## What it does

The tested position had an empty fluid state. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.
