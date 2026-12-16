---
layout: wiki
title: "Choose a default block state"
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
	// Register kubejs:block_hook_default with the settings below.
	event
		.create('kubejs:block_hook_default')
		.property(P.LIT)
		.defaultState(ctx => ctx.set(P.LIT, true))
})
```

## What it does

The registered block starts with `lit` set to `true`. This checks the property value only.
