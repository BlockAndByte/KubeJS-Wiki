---
layout: wiki
title: "Read the placement hand and item"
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
	// Register kubejs:block_hook_context with the settings below.
	event
		.create('kubejs:block_hook_context')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			if (ctx.getHand().name() === 'MAIN_HAND' && ctx.getItem().id === 'minecraft:stone')
				ctx.set(P.LIT, true)
		})
})
```

## What it does

The main-hand stone item matched both checks. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.
