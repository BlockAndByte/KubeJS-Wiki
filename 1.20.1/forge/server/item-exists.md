---
title: "Check whether an item exists"
topic_id: core.server.item-exists
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-exists.example1
---

Look for `item-exists` in the log.

Save this in `kubejs/server_scripts/item-exists.js`. Start the server.

## Syntax

`Item.exists(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `s.id` | Identifies the entry. |

`Item.exists(id)` checks the registry for the supplied identifier.

## Example

```javascript
// Check whether an item exists.
ServerEvents.loaded(event => {
	// Start with one plain stick.
	const s = Item.of('minecraft:stick')
	console.info(
		'item-exists exists ' +
			[
				Item.exists(s.id),
				Item.exists('kubejs:missing'),
				Item.isItem(s),
				Item.isItem(s.item),
				s.isEmpty(),
				Item.empty.isEmpty()
			].join('/')
	)
})
```

## What it does

The registry check `Item.exists('minecraft:stick')` returned true and a missing ID returned false. `Item.isItem()` returned false for the raw diamond hoe and for the stack returned by `Item.of()`. Use `Item.exists()` to check a registry ID.

## Issues

> On this build `Item.isItem` returned false for both a valid stick stack and its underlying item. Use `Item.exists` when testing a registry ID.
