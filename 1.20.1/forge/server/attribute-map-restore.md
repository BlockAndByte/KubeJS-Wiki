---
title: "Restore an item attribute map"
topic_id: core.server.attribute-map-restore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attribute-map-restore.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/attribute-map-restore.js`

Use an isolated game. This temporarily edits the shared item definitions, affecting more than one stack.

## Syntax

`item.kjs$setAttributeMap(original)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `original` | `original` | Previously saved attribute map to restore. |

`item.kjs$setAttributeMap(original)` restores the saved map in a `finally` block. The final check compares entry counts.

## Example

```javascript
// Restore an item attribute map.
ServerEvents.loaded(event => {
	function check(id) {
		// Select the underlying item definition.
		const item = Item.of('minecraft:' + id).item
		// Save its original attribute map.
		const original = item.kjs$getAttributeMap()
		// Record the initial number of entries.
		const count = original.size()
		// Request the editable map.
		const map = item.kjs$getMutableAttributeMap()
		// Choose one entry to remove.
		const first = map.entries().iterator().next()
		try {
			// Restore an item attribute map.
			map.remove(first.getKey(), first.getValue())
			return [count, item.kjs$getAttributeMap().size(), original.size()].join(':')
		} finally {
			item.kjs$setAttributeMap(original)
			if (item.kjs$getAttributeMap().size() !== count) throw new Error('restore failed')
		}
	}
	console.info(
		'map ' +
			[
				check('diamond_hoe'),
				check('diamond_sword'),
				check('diamond_chestplate'),
				check('trident')
			].join('/')
	)
})
```

## What it does

Save the original map before requesting a mutable one. Calling `item.kjs$setAttributeMap(original)` in a finally block restored both entries on all four tested items.
