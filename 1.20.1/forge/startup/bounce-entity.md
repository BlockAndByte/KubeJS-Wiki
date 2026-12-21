---
title: "Bounce an entity after landing"
topic_id: core.startup.bounce-entity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.bounce-entity.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/bounce-entity.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.bounce(factor)` applies a rebound inside the landing callback. Read vertical velocity before calling it.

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
			// Bounce an entity after landing.
			if (v === -3) ctx.setVelocity(0, 2, 0)
			if (v === -4)
				ctx.setVelocity(
					// Bounce an entity after landing.
					new (Java.loadClass('net.minecraft.world.phys.Vec3'))(0, 3, 0)
				)
		})
		.fallenOn(ctx => {
			if (ctx.fallHeight !== 7) return
			index++
			if (index === 1) ctx.applyFallDamage()
			if (index === 2) ctx.applyFallDamage(0.5)
			// Bounce an entity after landing.
			if (index === 3) ctx.applyFallDamage(4, 1)
			// Bounce an entity after landing.
			if (index === 4) ctx.applyFallDamage(6, 1, ctx.entity.damageSources().fall())
		})
})
```

## What it does

In the afterFallenOn callback, `ctx.velocity.y()` was -2. Calling `ctx.bounce(0.5)` changed vertical motion to 1. A landing context with fall height six reported six. In a separate after-landing context, a vertical velocity of −2 and bounce factor 0.5 gave +1 on the entity and the context.
