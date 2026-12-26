---
title: "Set velocity on landing"
topic_id: core.startup.landing-velocity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.landing-velocity.example1
---

Save this in `kubejs/startup_scripts/landing-velocity.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.setVelocity(x, y, z)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `x` | `0` | Velocity component along this axis. |
| `y` | `0.75` | Velocity component along this axis. |
| `z` | `0` | Velocity component along this axis. |

`ctx.setVelocity(x, y, z)` replaces the velocity components. Positive Y sends the entity upward.

## Example

```javascript
// Select the block registry and supply a callback.
StartupEvents.registry('block', event => {
	// Register the spring and its landing hooks.
	event.create('spring')
		// Store 1 under step when an entity steps on the block.
		.steppedOn(ctx => ctx.entity.persistentData.putInt('step',1))
		// Store 1 under fall when an entity lands.
		.fallenOn(ctx => ctx.entity.persistentData.putInt('fall',1))
		// Set X, Y and Z velocity in that order.
		.afterFallenOn(ctx => ctx.setVelocity(0,0.75,0))
})
```

## What it does

The landing callback replaced a pig's descending motion with an upward velocity of 0.75 and zero horizontal motion. The step and fall hooks each wrote their own marker when invoked separately.
