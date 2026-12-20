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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/add-effect.js`

```javascript
// Apply an effect.
ServerEvents.loaded(event => {
	const pig = event.server.overworld().createEntity('minecraft:pig')
	const effects = pig.potionEffects
	effects.add('minecraft:speed')
	// Apply an effect.
	effects.add('minecraft:jump_boost', 120)
	// Apply an effect.
	effects.add('minecraft:strength', 80, 2)
	// Apply an effect.
	effects.add('minecraft:haste', 60, 3, true, false)
	const lev = effects.getActive('minecraft:haste')
	const count = effects.getActive().size()
	const mapSize = effects.map.size()
	const speed = effects.getDuration('minecraft:speed')
	const jump = effects.getDuration('minecraft:jump_boost')
	const str = effects.getActive('minecraft:strength').amplifier
	const ok = effects.isApplicable(lev)
	effects.clear()
	console.info(
		'CORE1201 time ' + [speed, jump, str, lev.duration, lev.amplifier].join('/') + ' END'
	)
	console.info(
		'CORE1201 flags ' + [lev.isAmbient(), lev.isVisible(), ok].join('/') + ' END'
	)
	console.info(
		'CORE1201 active ' + [count, mapSize, effects.getActive().size()].join('/') + ' END'
	)
	console.info(
		'CORE1201 cleared ' +
			[
				effects.isActive('minecraft:speed'),
				effects.getDuration('minecraft:jump_boost'),
				effects.getActive('minecraft:haste') == null
			].join('/') +
			' END'
	)
})
```

## What it does

Call `mob.potionEffects.add` with the effect ID. Speed defaulted to 200 ticks. Additional arguments specify duration, amplifier, ambient status and particle visibility. The five-argument check applied Haste with 60 ticks, amplifier 3, ambient true and particles hidden. A second view of the same pig reported the same speed effect and its 75-tick duration.
