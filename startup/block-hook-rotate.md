---
layout: wiki
title: "Cycle a property on rotation"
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
	// Register kubejs:block_hook_rotate with the settings below.
	event
		.create('kubejs:block_hook_rotate')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.rotateState(ctx => ctx.cycle(P.LIT))
})
```

## What it does

A clockwise quarter turn changed `lit` from `false` to `true`.
