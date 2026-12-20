---
title: "Set output roll bounds"
topic_id: core.server.output-roll-bounds
kind: guide
folders:
  - server_scripts
examples:
  - core.server.output-roll-bounds.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/output-roll-bounds.js`

```javascript
// Set output roll bounds.
ServerEvents.loaded(event => {
	const Output = Java.loadClass('dev.latvian.mods.kubejs.item.OutputItem')
	const Input = Java.loadClass('dev.latvian.mods.kubejs.item.InputItem')
	// Set output roll bounds.
	const initial = Output.of(Item.of('minecraft:diamond_hoe'), 0.5)
	// Set output roll bounds.
	const range = initial.withRolls(2, 5)
	const fixed = initial.withRolls(3)
	const input = Input.of('2x minecraft:stick')
	console.info(
		'roll ' +
			[
				initial.rolls == null,
				range.rolls.minValue,
				range.rolls.maxValue,
				fixed.rolls.minValue,
				fixed.rolls.maxValue,
				range.chance,
				range.item.id
			].join('/')
	)
	console.info(
		'valid ' +
			[input.validForMatching(), input.count, Input.EMPTY.validForMatching()].join(
				'/'
			)
	)
})
```

## What it does

On an `OutputItem` loaded from `dev.latvian.mods.kubejs.item.OutputItem`, `withRolls(2, 5)` set a lower bound of 2 and upper bound of 5. Passing 3 alone set both bounds to 3. The copy retained its diamond hoe and 0.5 chance. This verifies the data stored on the output. `OutputItem.of` preserved `chance`, `minRolls` and `maxRolls` when given a JSON object from `JsonIO.parseRaw`. The diamond hoe retained a chance of 0.25 and a range of two to five rolls. A plain JavaScript object with the same fields kept the item but left the chance and range unset.
