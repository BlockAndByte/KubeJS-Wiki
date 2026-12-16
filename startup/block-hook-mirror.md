---
layout: wiki
title: "Change a property when mirrored"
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
	// Register kubejs:block_hook_mirror with the settings below.
	event
		.create('kubejs:block_hook_mirror')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.mirrorState(ctx => ctx.set(P.LIT, !ctx.getValue(P.LIT)))
})
```

## What it does

A left-right mirror changed `lit` from `false` to `true`.
