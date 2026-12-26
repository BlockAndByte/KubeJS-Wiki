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

`event.create(id).effect(effect).effect(effect, duration).effect(effect, duration, amplifier).effect(id, ticks, amplifier, ambient, particles).effect(id, ticks, amplifier, ambient, particles, icon).effect(effect, duration, amplifier, ambient, showParticles, showIcon, extra)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'test_drink'` | Registry name for the new entry. |
| `effect.effect` | `'minecraft:speed'` | Effect to apply. |
| `effect.effect (2)` | `'minecraft:strength'` | Effect to apply. |
| `effect.duration` | `80` | Duration of the status effect in ticks. |
| `effect.effect (3)` | `'minecraft:haste'` | Effect to apply. |
| `effect.duration (2)` | `90` | Duration of the status effect in ticks. |
| `effect.amplifier` | `1` | Effect strength, starting at zero for level I. |
| `effect.id` | `'minecraft:jump_boost'` | Identifier of the status effect. |
| `effect.ticks` | `100` | Duration of the effect in game ticks. |
| `effect.amplifier (2)` | `2` | Effect strength, starting at zero for level I. |
| `effect.ambient` | `true` | Controls the ambient effect flag. |
| `effect.particles` | `false` | Controls whether effect particles are visible. |
| `effect.id (2)` | `'minecraft:regeneration'` | Identifier of the status effect. |
| `effect.ticks (2)` | `110` | Duration of the effect in game ticks. |
| `effect.amplifier (3)` | `3` | Effect strength, starting at zero for level I. |
| `effect.ambient (2)` | `false` | Controls the ambient effect flag. |
| `effect.particles (2)` | `false` | Controls whether effect particles are visible. |
| `icon` | `true` | Icon to display. |
| `effect.effect (4)` | `'minecraft:invisibility'` | Effect to apply. |
| `effect.duration (3)` | `120` | Duration of the status effect in ticks. |
| `effect.amplifier (4)` | `1` | Effect strength, starting at zero for level I. |
| `effect.ambient (3)` | `false` | Controls the ambient effect flag. |
| `showParticles` | `true` | Controls particle visibility. |
| `showIcon` | `true` | Controls the effect icon. |
| `extra` | `null` | Hidden effect to apply after the active one. This example supplies none. |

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
