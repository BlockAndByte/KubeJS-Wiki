---
title: "Serialize a stack"
topic_id: core.server.to-item-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.to-item-string.example1
---

Look for `to-item-string` in the log.

Save this in `kubejs/server_scripts/to-item-string.js`. Start the server.

## Syntax

`pair.toItemString()`

`stack.toItemString()` formats the item and its quantity for use in a script.

## Example

```javascript
// Serialize a stack.
ServerEvents.loaded(event => {
	// Start with one plain stick.
	const s = Item.of('minecraft:stick')
	// Build a stack from the item and the requested count.
	const pair = Item.of(s, 2)
	// The first argument identifies the item. The second supplies its NBT.
	const tagged = Item.of(s, { test: 1 })
	// Pass the item, count and NBT.
	const stack = Item.of(s, 3, { test: 1 })
	console.info(
		'to-item-string serialized ' +
			[
				stack.toNBT().getString('id'),
				stack.toNBT().getByte('Count'),
				pair.toItemString()
			].join('/')
	)
})
```

## What it does

Two sticks produced the quoted expression `'2x minecraft:stick'` with `toItemString()`. The structured form from `toNBT()` preserved the ID and count of a tagged stack.
