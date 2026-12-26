---
title: "Store item counts in a map"
topic_id: core.server.item-count-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-count-map.example1
---

Save this in `kubejs/server_scripts/item-count-map.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`Utils.newMap()`

Runs when the server finishes loading.

`Utils.newMap()` Associate the first item ID with a stack size of four.

## Example

```javascript
// Keep a list of items and a separate map of stack sizes.
ServerEvents.loaded(event => {
	// Create a writable list of item IDs.
	const items = Utils.newList()
	items.add('minecraft:oak_log')
	items.add('minecraft:birch_log')
	// Associate the first item ID with a stack size of four.
	const counts = Utils.newMap()
	// Use the first item ID as the map key and four as its count.
	counts.put(items.get(0), 4)
	console.info(items.get(0) + ' x ' + counts.get(items.get(0)))
})
```

## What it does

The log printed `minecraft:oak_log x 4`. The list held two IDs. The map stored a count for just the first one. Calling `Utils.newList()` or `Utils.newMap()` again produced a separate empty collection. Both `Utils.emptyList()` and `Utils.emptyMap()` had size zero.
