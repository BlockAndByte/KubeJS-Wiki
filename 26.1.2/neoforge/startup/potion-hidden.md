---
title: Supply a hidden potion effect
topic_id: core.startup.potion-hidden
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-hidden.example
section: Startup scripts
related:
  - core.startup.potion-particles
  - core.startup.potion-icon
  - core.startup.mob-effect-toggle
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the potion registry and use the callback to register entries.
StartupEvents.registry('potion', event => {
	// Register kubejs:potion_hidden with the settings below.
	event
		.create('kubejs:potion_hidden')
		// Effect, duration in ticks, amplifier, ambient, particles, icon, hidden effect.
		.effect(
			'minecraft:speed',
			100,
			1,
			false,
			true,
			true,
			// Effect, duration in ticks, amplifier.
			new (Java.loadClass('net.minecraft.world.effect.MobEffectInstance'))(
				'minecraft:speed',
				200,
				0
			)
		)
})
```

## What it does

Stores Speed II for 100 ticks with a hidden Speed I instance of 200 ticks. Both durations and amplifiers were checked on the registered effect.
