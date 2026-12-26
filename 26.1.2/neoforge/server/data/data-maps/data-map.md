---
title: Inspect data map entries
topic_id: core.server.data-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.data-map.example
section: Server scripts
related:
  - core.server.data-item
  - core.server.data-compost
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`compost.keys().count()`

`compost.byKey().size()`

`compost.keys().count()` counts mapped keys. Compare it with `compost.byKey().size()` to check the backing map.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Open the item registry.
	const items = Registry.of('minecraft:item')
	// Store the data map result in compost.
	const compost = items.getDataMap('neoforge:compostables')
	console.info(
		'data-map ' +
			[
				compost.keys().count(),
				compost.byKey().size(),
				compost.iterator().hasNext(),
				compost.registry().key().identifier(),
				compost.type().id()
			].join(' / ')
	)
})
```

## What it does

The key stream and backing map returned the same count. The iterator had an entry, and the compostables map belonged to the item registry.
