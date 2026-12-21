---
title: "Set an integer block property"
topic_id: core.startup.integer-block-state
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.integer-block-state.example1
---

Save this in `kubejs/startup_scripts/integer-block-state.js`. Restart the server.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`ctx.set(power, 3)` Set the default power to 3.

## Example

```javascript
// Register a block during startup.
StartupEvents.registry('block',event=>{
	// Use the built-in power property with values from 0 to 15.
	const power=Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties').POWER
	// Give the signal marker this property.
	event.create('signal_marker').property(power)
		// Set the default power to 3.
		.defaultState(ctx=>ctx.set(power,3))
		// Set power to 15 in the rotated state.
		.rotateState(ctx=>ctx.set(power,15))
		// Cycle power to its next value in the mirrored state.
		.mirrorState(ctx=>ctx.cycle(power))
})
```

## What it does

The power property began at 3. Rotation returned a state with power 15, then mirroring cycled it to 0. The placed block still had power 3 after computing those two states.
