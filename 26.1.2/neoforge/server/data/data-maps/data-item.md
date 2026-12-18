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
  - core.server.data-types
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in items.
	const items = Registry.of('minecraft:item')
	// Store the data map result in compost.
	const compost = items.getDataMap('neoforge:compostables')
	// Store the next result in entry.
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
