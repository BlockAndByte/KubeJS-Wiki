---
title: "Apply fall damage on landing"
topic_id: core.startup.fall-damage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fall-damage.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/fall-damage.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`ctx.applyFallDamage()`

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
			// Apply fall damage on landing.
			if (v === -3) ctx.setVelocity(0, 2, 0)
			if (v === -4)
				ctx.setVelocity(
					// Apply fall damage on landing.
					new (Java.loadClass('net.minecraft.world.phys.Vec3'))(0, 3, 0)
				)
		})
		.fallenOn(ctx => {
			if (ctx.fallHeight !== 7) return
			index++
			if (index === 1) ctx.applyFallDamage()
			if (index === 2) ctx.applyFallDamage(0.5)
			// Apply fall damage on landing.
			if (index === 3) ctx.applyFallDamage(4, 1)
			// Apply fall damage on landing.
			if (index === 4) ctx.applyFallDamage(6, 1, ctx.entity.damageSources().fall())
		})
})
```

## What it does

For a fall height of seven, cows starting at ten health finished at six with `ctx.applyFallDamage()` and eight with a multiplier of 0.5. Supplying height four and multiplier one left nine health. Height six, multiplier one and the explicit fall damage source left seven.
