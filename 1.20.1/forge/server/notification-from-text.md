---
title: "Create a notification builder from text"
topic_id: core.server.notification-from-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.notification-from-text.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/notification-from-text.js`

```javascript
// Create a notification builder from text.
ServerEvents.loaded(event => {
	// Create a notification builder from text.
	const i = InputItem.of(Ingredient.of('minecraft:stick'), 2)
	// Create a notification builder from text.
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
	// Create a notification builder from text.
	const a = Notification.of(null, 'Tools')
	// Create a notification builder from text.
	const b = Notification.of(null, { text: 'Garden' })
	console.info(
		'CORE1201 toast ' +
			// Create a notification builder from text.
			[a.text.string, Notification.of(null, a) === a, b == null].join('/') +
			' END'
	)
})
```

## What it does

The two-argument Notification.of call with a null context and the string Tools created a builder with that text. Passing an existing builder preserved it.

## Issues

A plain object containing a text field returned null in this overload.
