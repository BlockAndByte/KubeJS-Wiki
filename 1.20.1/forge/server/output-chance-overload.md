---
title: "Set an output item chance"
topic_id: core.server.output-chance-overload
kind: guide
folders:
  - server_scripts
examples:
  - core.server.output-chance-overload.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/output-chance-overload.js`

## Syntax

`OutputItem.of(stack, chance)`

Pass the hoe stack and a chance of 0.5. Read fields two and three in `pair`. This checks the stored chance only.

## Example

```javascript
// Set an output item chance.
ServerEvents.loaded(event => {
	// Set an output item chance.
	const i = InputItem.of(Ingredient.of('minecraft:stick'), 2)
	// Set an output item chance.
	const o = OutputItem.of(Item.of('minecraft:diamond_hoe'), 0.5)
	// Prepare JSON for the final two fields.
	const j = JsonIO.of({ a: 4, tag: 'birch' })
	console.info(
		'pair ' +
			[
				i.count,
				o.item.id,
				o.chance,
				j.asJsonObject.get('a').asInt,
				j.asJsonObject.get('tag').asString
			].join('/')
	)
	console.info(
		'axes ' +
			[
				RotationAxis.values().length,
				RotationAxis.valueOf('ZP') === RotationAxis.ZP
			].join('/')
	)
	// Set an output item chance.
	const a = Notification.of(null, 'Tools')
	// Set an output item chance.
	const b = Notification.of(null, { text: 'Garden' })
	console.info(
		'toast ' +
			// Set an output item chance.
			[a.text.string, Notification.of(null, a) === a, b == null].join('/')
	)
})
```

## What it does

OutputItem.of with a diamond hoe stack and the number 0.5 retained both the item and the chance value. This checks the output object only. Calling `withChance(0.25)` on a two-stick stack produced an output with a chance of 0.25. Calling `withCount(4).withChance(0.75)` on that output retained the NBT and left the first output at two sticks and 0.25. This checks the stored values only. The output’s `toString()` returned `'2x minecraft:stick'`. Read the chance and roll bounds separately because they were absent from that string.
