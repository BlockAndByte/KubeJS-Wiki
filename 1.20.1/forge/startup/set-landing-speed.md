---
title: "Set velocity after landing"
topic_id: core.startup.set-landing-speed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.set-landing-speed.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/set-landing-speed.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.setVelocity(x, y, z)` replaces the velocity components. Positive Y sends the entity upward.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	let index = 0
	event
		.create('landing')
		.afterFallenOn(ctx => {
			// Read vertical speed before changing the landing.
			const v = ctx.velocity.y()
			if (v === -2) ctx.bounce(0.5)
			// Set velocity after landing.
			if (v === -3) ctx.setVelocity(0, 2, 0)
			if (v === -4)
				ctx.setVelocity(
					// Set velocity after landing.
					new (Java.loadClass('net.minecraft.world.phys.Vec3'))(0, 3, 0)
				)
		})
		.fallenOn(ctx => {
			if (ctx.fallHeight !== 7) return
			index++
			if (index === 1) ctx.applyFallDamage()
			if (index === 2) ctx.applyFallDamage(0.5)
			// Set velocity after landing.
			if (index === 3) ctx.applyFallDamage(4, 1)
			// Set velocity after landing.
			if (index === 4) ctx.applyFallDamage(6, 1, ctx.entity.damageSources().fall())
		})
})
```

## What it does

The call `ctx.setVelocity(0, 2, 0)` set upward speed to 2. The overload taking a Vec3 set upward speed to 3 for a vector with coordinates 0, 3, 0.
