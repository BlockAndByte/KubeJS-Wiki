---
title: "Apply an effect"
topic_id: core.server.add-effect
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-effect.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/add-effect.js`

## Syntax

`effects.add(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:speed'` | Effect to apply. |

`effects.add(id, ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:jump_boost'` | Effect to apply. |
| `ticks` | `120` | Optional duration in ticks. |

`effects.add(id, ticks, amplifier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:strength'` | Effect to apply. |
| `ticks` | `80` | Optional duration in ticks. |
| `amplifier` | `2` | Effect strength, starting at zero for level I. |

`effects.add(id, ticks, amplifier, ambient, visible)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:haste'` | Effect to apply. |
| `ticks` | `60` | Optional duration in ticks. |
| `amplifier` | `3` | Effect strength, starting at zero for level I. |
| `ambient` | `true` | Controls the ambient effect flag. |
| `visible` | `false` | Controls particle visibility in the five-argument form. |

`effects.add(id, ticks, amplifier, ambient, visible)` applies an effect. The shorter calls omit trailing settings.

## Example

```javascript
// Apply an effect.
ServerEvents.loaded(event => {
	// Prepare a pig.
	const pig = event.server.overworld().createEntity('minecraft:pig')
	// Read the effect container.
	const effects = pig.potionEffects
	effects.add('minecraft:speed')
	// Apply an effect.
	effects.add('minecraft:jump_boost', 120)
	// Apply an effect.
	effects.add('minecraft:strength', 80, 2)
	// Apply an effect.
	effects.add('minecraft:haste', 60, 3, true, false)
	// Inspect Haste.
	const lev = effects.getActive('minecraft:haste')
	// Count active effects.
	const count = effects.getActive().size()
	// Compare the effect map size.
	const mapSize = effects.map.size()
	// Check the default duration.
	const speed = effects.getDuration('minecraft:speed')
	// Read the jump duration.
	const jump = effects.getDuration('minecraft:jump_boost')
	// Check the Strength amplifier.
	const str = effects.getActive('minecraft:strength').amplifier
	// Test whether Haste is applicable.
	const ok = effects.isApplicable(lev)
	effects.clear()
	console.info(
		'time ' + [speed, jump, str, lev.duration, lev.amplifier].join('/')
	)
	console.info(
		'flags ' + [lev.isAmbient(), lev.isVisible(), ok].join('/')
	)
	console.info(
		'active ' + [count, mapSize, effects.getActive().size()].join('/')
	)
	console.info(
		'cleared ' +
			[
				effects.isActive('minecraft:speed'),
				effects.getDuration('minecraft:jump_boost'),
				effects.getActive('minecraft:haste') == null
			].join('/')
	)
})
```

## What it does

Call `mob.potionEffects.add` with the effect ID. Speed defaulted to 200 ticks. Additional arguments specify duration, amplifier, ambient status and particle visibility. The five-argument check applied Haste with 60 ticks, amplifier 3, ambient true and particles hidden. In a separate check with a different duration, a second view of the pig reported the same speed effect and its 75-tick duration.
