---
layout: wiki
title: "Set a property on placement"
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
