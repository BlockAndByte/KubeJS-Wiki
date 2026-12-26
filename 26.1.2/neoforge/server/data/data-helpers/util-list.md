---
title: Build a list and a map
topic_id: core.server.util-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-list.example
section: Server scripts
related:
  - core.server.util-reset
  - core.server.util-count
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.newList()`

`Utils.newMap()`

`Utils.newList()` stores values by position. `Utils.newMap()` creates a map for looking them up by key.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the new list result in list.
	const list = Utils.newList()
	list.add('minecraft:diamond_hoe')
	// Store the new map result in map.
	const map = Utils.newMap()
	// Key, value.
	map.put('hoe', list.get(0))
	console.info(
		'util-list ' +
			(list.get(0) +
				' / ' +
				map.get('hoe') +
				' / ' +
				Utils.emptyList().size() +
				' / ' +
				Utils.emptyMap().size())
	)
})
```

## What it does

Adds a hoe ID to a list and stores it under `hoe` in the map. Both empty helpers returned collections of size zero.
