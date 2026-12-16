---
layout: wiki
title: "Get an ingredient tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'ingredient-instance-tag ' + Ingredient.of('#minecraft:logs').getTagKey().location()
	)
})
```

## What it does

Reads the `minecraft:logs` tag key from an ingredient.
