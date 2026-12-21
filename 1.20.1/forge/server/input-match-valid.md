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

## Syntax

`input.validForMatching()`

Compare a counted input with `Input.EMPTY` on the `valid` line.

## Example

```javascript
// Check whether an ingredient can match.
ServerEvents.loaded(event => {
	// Load the output factory.
	const Output = Java.loadClass('dev.latvian.mods.kubejs.item.OutputItem')
	// Load the input factory.
	const Input = Java.loadClass('dev.latvian.mods.kubejs.item.InputItem')
	// Check whether an ingredient can match.
	const initial = Output.of(Item.of('minecraft:diamond_hoe'), 0.5)
	// Check whether an ingredient can match.
	const range = initial.withRolls(2, 5)
	// Set both roll bounds to three.
	const fixed = initial.withRolls(3)
	// Prepare a counted input.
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
