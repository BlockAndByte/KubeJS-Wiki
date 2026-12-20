---
title: "Clear effects"
topic_id: core.server.clear-effects
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clear-effects.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/clear-effects.js`

```javascript
// Clear effects.
ServerEvents.loaded(event => {
	const pig = event.server.overworld().createEntity('minecraft:pig')
	const effects = pig.potionEffects
	effects.add('minecraft:speed')
	// Clear effects.
	effects.add('minecraft:jump_boost', 120)
	// Clear effects.
	effects.add('minecraft:strength', 80, 2)
	// Clear effects.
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

The test mob had four effects. After `mob.potionEffects.clear()`, its effect collection was empty, the duration check returned zero and the individual lookup returned null. After clearing, the speed check returned false and the other view’s effect map was empty.
