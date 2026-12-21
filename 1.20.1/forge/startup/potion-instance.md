---
title: "Add an effect instance to a potion"
topic_id: core.startup.potion-instance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion-instance.example1
---

Save this in `kubejs/startup_scripts/potion-instance.js`. Restart the server.

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.addEffect(new Instance(Effects.MOVEMENT_SPEED,120,2))`.

## Example

```javascript
// Pass the potion registry and a callback.
StartupEvents.registry('potion',event=>{
	// Load the vanilla effect constants.
	const Effects=Java.loadClass('net.minecraft.world.effect.MobEffects')
	// Load the effect instance class.
	const Instance=Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
	// Pass the speed effect, duration in ticks and amplifier to the effect constructor.
	event.create('swift').addEffect(new Instance(Effects.MOVEMENT_SPEED,120,2))
})
```

## What it does

The resulting potion contained a speed effect with duration 120 ticks and amplifier 2.
