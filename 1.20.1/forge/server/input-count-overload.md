---
title: "Give an input ingredient a count"
topic_id: core.server.input-count-overload
kind: guide
folders:
  - server_scripts
examples:
  - core.server.input-count-overload.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/input-count-overload.js`

```javascript
// Give an input ingredient a count.
ServerEvents.loaded(event => {
	// Give an input ingredient a count.
	const i = InputItem.of(Ingredient.of('minecraft:stick'), 2)
	// Give an input ingredient a count.
	const o = OutputItem.of(Item.of('minecraft:diamond_hoe'), 0.5)
	const j = JsonIO.of({ a: 4, tag: 'birch' })
	console.info(
		'CORE1201 pair ' +
			[
				i.count,
				o.item.id,
				o.chance,
				j.asJsonObject.get('a').asInt,
				j.asJsonObject.get('tag').asString
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 axes ' +
			[
				RotationAxis.values().length,
				RotationAxis.valueOf('ZP') === RotationAxis.ZP
			].join('/') +
			' END'
	)
	// Give an input ingredient a count.
	const a = Notification.of(null, 'Tools')
	// Give an input ingredient a count.
	const b = Notification.of(null, { text: 'Garden' })
	console.info(
		'CORE1201 toast ' +
			// Give an input ingredient a count.
			[a.text.string, Notification.of(null, a) === a, b == null].join('/') +
			' END'
	)
})
```

## What it does

InputItem.of with a stick ingredient and a count of two returned an input carrying that count. Passing a single stick stack to `InputItem.of` produced a count of one. Passing a stick ingredient and `3` produced a count of three. Calling `unwrap()` on a three-count input returned three entries, each with count one. Passing its current count to `withCount` returned the same input.
