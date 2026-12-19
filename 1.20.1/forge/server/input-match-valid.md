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

Look for `CORE1201` in the log to find the values printed by the script.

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
		'CORE1201 roll ' +
			[
				initial.rolls == null,
				range.rolls.minValue,
				range.rolls.maxValue,
				fixed.rolls.minValue,
				fixed.rolls.maxValue,
				range.chance,
				range.item.id
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 valid ' +
			[input.validForMatching(), input.count, Input.EMPTY.validForMatching()].join(
				'/'
			) +
			' END'
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.item.InputItem` with `Java.loadClass()`. Calling `validForMatching()` on the input from `of('2x minecraft:stick')` returned true and the count was 2. The empty input returned false.
