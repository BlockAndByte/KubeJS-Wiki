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

`kubejs/server_scripts/clear-effects.js`

## Syntax

`effects.clear()`

Removes active effects from this entity. Compare the size before and after.

## Example

```javascript
// Clear effects.
ServerEvents.loaded(event => {
	// Prepare a pig.
	let pig = event.server.overworld().createEntity('minecraft:pig')
	// Read the effect container.
	let effects = pig.potionEffects
	effects.add('minecraft:speed')
	// Clear effects.
	effects.add('minecraft:jump_boost', 120)
	// Clear effects.
	effects.add('minecraft:strength', 80, 2)
	// Clear effects.
	effects.add('minecraft:haste', 60, 3, true, false)
	// Inspect Haste.
	let lev = effects.getActive('minecraft:haste')
	// Count active effects.
	let count = effects.getActive().size()
	// Compare the effect map size.
	let mapSize = effects.map.size()
	// Check the default duration.
	let speed = effects.getDuration('minecraft:speed')
	// Read the jump duration.
	let jump = effects.getDuration('minecraft:jump_boost')
	// Check the Strength amplifier.
	let str = effects.getActive('minecraft:strength').amplifier
	// Test whether Haste is applicable.
	let ok = effects.isApplicable(lev)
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

The test mob had four effects. After `mob.potionEffects.clear()`, its effect collection was empty, the duration check returned zero and the individual lookup returned null. After clearing, the speed check returned false and the other view’s effect map was empty.
