---
title: "Choose potion effect parameters"
topic_id: core.startup.potion
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.potion.example1
---

Save this in `kubejs/startup_scripts/potion.js`. Restart the server.

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

## Example

```javascript
// Select the potion registry and supply a builder callback.
StartupEvents.registry('potion', event => {
	// Create a potion with several effect entries.
	event.create('test_drink')
		// Supply just the effect ID.
		.effect('minecraft:speed')
		// Supply the effect ID and duration in ticks.
		.effect('minecraft:strength',80)
		// Add the amplifier after the ID and duration.
		.effect('minecraft:haste',90,1)
		// Give the ID, ticks, amplifier, ambient flag and particle visibility.
		.effect('minecraft:jump_boost',100,2,true,false)
		// Give the ID, ticks, amplifier, ambient flag, particle visibility and icon visibility.
		.effect('minecraft:regeneration',110,3,false,false,true)
		// Give the ID, ticks, amplifier, ambient flag, particle visibility, icon visibility and optional hidden effect.
		.effect('minecraft:invisibility',120,1,false,true,true,null)
})
```

## What it does

The one-argument form stored a duration of zero. Add the duration in ticks and optionally an amplifier. The longer forms store ambient status, particle visibility, icon visibility and a hidden effect. The five-argument form used the particle setting for the icon too. The seventh argument accepts a hidden `MobEffectInstance`. A 40-tick speed effect saved a 200-tick speed effect inside it. Calling `addEffect` with a haste instance added a second, independent effect. When the stronger speed effect expired at tick 40, the weaker effect took over with 160 ticks left. It expired at tick 200. The hidden effect’s duration counts down while the stronger effect is active.
