---
layout: wiki
title: "Use oak behavior for a button"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_wood_button with the settings below.
	event
		.create('kubejs:block_wood_button', 'button')
		.behaviour(
			Java.loadClass('net.minecraft.world.level.block.state.properties.BlockSetType').OAK
		)
})
```

## What it does

The registered button uses `minecraft:block.wood.break` with the oak block set.
