---
title: Count block state properties
topic_id: core.startup.block-hook-properties
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-properties.example
section: Startup scripts
related:
  - core.startup.block-hook-fall
  - core.startup.block-hook-default
  - core.startup.block-hook-rotate
  - core.startup.block-hook-inside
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
	// Register kubejs:block_hook_properties with the settings below.
	event
		.create('kubejs:block_hook_properties')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, false))
		.placementState(ctx => {
			if (ctx.properties.size() === 1 && ctx.values.size() === 1)
				ctx.set(P.LIT, true)
		})
})
```

## What it does

The registered state had one property and one property value. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.
