---
layout: wiki
title: "Convert a stack to an ingredient"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe')
	console.info(
		'ingredient ' +
			hoe.asIngredient().test(hoe) +
			' ' +
			hoe.asIngredient().test(Item.of('minecraft:stick'))
	)
})
```

## What it does

The ingredient accepted the hoe and rejected a stick.
