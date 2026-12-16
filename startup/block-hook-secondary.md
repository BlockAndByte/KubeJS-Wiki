---
layout: wiki
title: "Check secondary use during placement"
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
	// Register kubejs:block_hook_secondary with the settings below.
	event
		.create('kubejs:block_hook_secondary')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			if (!ctx.isSecondaryUseActive()) ctx.set(P.LIT, true)
		})
})
```

## What it does

The test player was not using secondary placement. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.
