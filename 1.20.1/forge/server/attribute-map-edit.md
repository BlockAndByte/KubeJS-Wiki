---
title: "Edit a mutable attribute map"
topic_id: core.server.attribute-map-edit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attribute-map-edit.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/attribute-map-edit.js`

Use an isolated game. This temporarily edits the shared item definitions, affecting more than one stack.

## Syntax

`item.kjs$getMutableAttributeMap()`

Exposes a writable map. Save the original before requesting this view.

## Example

```javascript
// Edit a mutable attribute map.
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
			// Edit a mutable attribute map.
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

On the item definition, `item.kjs$getMutableAttributeMap()` returned a map whose changes affected the item. Removing one entry left one active entry while the previously saved original retained two. This changes a shared item definition.
