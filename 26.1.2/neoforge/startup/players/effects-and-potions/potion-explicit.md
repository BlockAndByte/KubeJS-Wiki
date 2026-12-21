---
title: Add an explicit effect instance
topic_id: core.startup.potion-explicit
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-explicit.example
section: Startup scripts
related:
  - core.startup.mob-effect-modifier
  - core.startup.potion-basic
  - core.startup.mob-effect-category
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.addEffect(instance)` accepts a constructed effect instance. The example passes the Speed ID, 180 ticks and amplifier 1 to its constructor.

## Example

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_explicit with the settings below.
	event
		.create('kubejs:potion_explicit')
		.addEffect(
			// Effect, duration in ticks, amplifier.
			new (Java.loadClass('net.minecraft.world.effect.MobEffectInstance'))(
				'minecraft:speed',
				180,
				1
			)
		)
})
```

## What it does

The supplied effect instance adds Speed II for 180 ticks.
