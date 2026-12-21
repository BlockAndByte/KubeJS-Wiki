---
title: "Change a property on rotation"
topic_id: core.startup.rotate-state
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.rotate-state.example1
---

Save this in `kubejs/startup_scripts/rotate-state.js`. Restart the server.

## Syntax

`.rotateState(callback)` cycles the registered boolean on rotation. Mirroring resets it to false.

## Example

```javascript
// Choose the block registry and supply the callback.
StartupEvents.registry('block', event => {
	// Get the vanilla lit property.
	const lit=Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties').LIT
	// Register the toggle and its lit property.
	event.create('toggle').property(lit)
		// Give the lit property its initial false value.
		.defaultState(ctx=>ctx.set(lit,false))
		.rotateState(ctx=>ctx.cycle(lit))
		// Reset the lit property to false.
		.mirrorState(ctx=>ctx.set(lit,false))
})
```

## What it does

The block began with `lit` set to false. A clockwise quarter turn toggled the property on. A left-right mirror set it back to false. The property alone does not establish a light level. With a north-facing furnace, a 90-degree clockwise rotation returned east for the direction and the state. Cycling the lit flag changed only the working state.
