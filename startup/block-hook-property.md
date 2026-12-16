---
layout: wiki
title: "Check a block property before setting it"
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
	// Register kubejs:block_hook_property with the settings below.
	event
		.create('kubejs:block_hook_property')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			if (ctx.hasProperty(P.LIT) && !ctx.get(P.LIT)) ctx.set(P.LIT, true)
		})
})
```

## What it does

The property existed and its initial value was false. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.
