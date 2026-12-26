---
title: Inspect a data map value
topic_id: core.server.data-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-item.example
section: Server scripts
related:
  - core.server.data-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`compost.iterator().next()`

`entry.element()`

`entry.data().chance()`

`compost.iterator().next()` needs a nonempty map. Read the registered item with `element()` and the compost settings with `data()`.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// Store the data map result in compost.
	const compost = items.getDataMap('neoforge:compostables')
	// Take the first composting entry.
	const entry = compost.iterator().next()
	console.info(
		'data-item ' +
			[
				items.containsValue(entry.element()),
				entry.data().chance() >= 0,
				entry.data().chance() <= 1
			].join(' / ')
	)
})
```

## What it does

Reads the first entry in the compostables map. Its element belonged to the item registry and the recorded chance was between zero and one inclusive.
