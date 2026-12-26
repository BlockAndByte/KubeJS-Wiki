---
title: "Look up a rotation axis by name"
topic_id: core.server.rotation-axis-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rotation-axis-name.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/rotation-axis-name.js`

## Syntax

`RotationAxis.valueOf(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'ZP'` | Name used to identify the entry. |

`RotationAxis.valueOf(name)` looks up a named axis such as `ZP`.

## Example

```javascript
// Look up a rotation axis by name.
ServerEvents.loaded(event => {
	// Look up a rotation axis by name.
	const i = InputItem.of(Ingredient.of('minecraft:stick'), 2)
	// Look up a rotation axis by name.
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
	// Look up a rotation axis by name.
	const a = Notification.of(null, 'Tools')
	// Look up a rotation axis by name.
	const b = Notification.of(null, { text: 'Garden' })
	console.info(
		'toast ' +
			// Look up a rotation axis by name.
			[a.text.string, Notification.of(null, a) === a, b == null].join('/')
	)
})
```

## What it does

RotationAxis.values() returned six entries. RotationAxis.valueOf('ZP') returned the same positive Z axis as RotationAxis.ZP. Each of `XN`, `XP`, `YN`, `YP`, `ZN` and `ZP` resolved back to its original rotation axis.
