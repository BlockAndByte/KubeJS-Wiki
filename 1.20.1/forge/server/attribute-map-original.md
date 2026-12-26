---
title: "Read an item attribute map"
topic_id: core.server.attribute-map-original
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attribute-map-original.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/attribute-map-original.js`

Use an isolated game. This temporarily edits the shared item definitions, affecting more than one stack.

## Syntax

`item.kjs$getAttributeMap()`

`item.kjs$getAttributeMap().size()`

`item.kjs$getAttributeMap()` reads the item definition’s attribute map. The test assumes it has at least one entry.

## Example

```javascript
// Read an item attribute map.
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
			// Read an item attribute map.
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

Use `Item.of('minecraft:diamond_hoe').item.kjs$getAttributeMap()` to read the item definition. The diamond hoe, diamond sword, diamond chestplate and trident each had two entries.
