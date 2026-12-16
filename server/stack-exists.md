---
layout: wiki
title: "Check whether an item exists"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:diamond_hoe'
	console.info(
		'exists ' +
			Item.exists(id) +
			' ' +
			Item.exists('minecraft:missing_example') +
			' ' +
			Item.getId(Item.getItem(id)) +
			' ' +
			Item.isItem(Item.of(id)) +
			' ' +
			Item.isItem(id)
	)
})
```

## What it does

The hoe existed and the missing ID did not. `isItem` returned true for a stack and false for the ID string.
