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

`kubejs/server_scripts/notification-from-text.js`

## Syntax

`Notification.of(context, text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `context` | `null` | The example passes null to create the builder without a context. |
| `text` | `'Tools'` | Text to store in the notification. Creating the builder does not send it. |

`Notification.of(null, text)` constructs a notification without sending it.

## Example

```javascript
// Create a notification builder from text.
ServerEvents.loaded(event => {
	// Create a notification builder from text.
	const i = InputItem.of(Ingredient.of('minecraft:stick'), 2)
	// Create a notification builder from text.
	const o = OutputItem.of(Item.of('minecraft:diamond_hoe'), 0.5)
	// Convert the sample data to JSON.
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
	// Create a notification builder from text.
	const a = Notification.of(null, 'Tools')
	// Create a notification builder from text.
	const b = Notification.of(null, { text: 'Garden' })
	console.info(
		'toast ' +
			// Create a notification builder from text.
			[a.text.string, Notification.of(null, a) === a, b == null].join('/')
	)
})
```

## What it does

The two-argument Notification.of call with a null context and the string Tools created a builder with that text. Passing an existing builder preserved it.

## Issues

> A plain object containing a text field returned null in this overload.
