---
title: "Check whether an ingredient can match"
topic_id: core.server.input-match-valid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.input-match-valid.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/input-match-valid.js`

```javascript
// Check whether an ingredient can match.
ServerEvents.loaded(event => {
	const Output = Java.loadClass('dev.latvian.mods.kubejs.item.OutputItem')
	const Input = Java.loadClass('dev.latvian.mods.kubejs.item.InputItem')
	// Check whether an ingredient can match.
	const initial = Output.of(Item.of('minecraft:diamond_hoe'), 0.5)
	// Check whether an ingredient can match.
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

Load `dev.latvian.mods.kubejs.item.InputItem` with `Java.loadClass()`. Calling `validForMatching()` on the input from `of('2x minecraft:stick')` returned true and the count was 2. The empty input returned false.
