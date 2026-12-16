---
layout: wiki
title: "Look up an item by name"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'stack-find ' + Item.findItem('minecraft:diamond_hoe').getOrThrow().value().toString()
	)
})
```

## What it does

Resolves a known ID. `getOrThrow()` unwraps the result, and `value()` returns the item held by the registry entry.
