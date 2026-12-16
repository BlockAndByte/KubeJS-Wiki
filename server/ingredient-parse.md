---
layout: wiki
title: "Parse an ingredient string"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'ingredient-parse ' +
			Ingredient.parseString('minecraft:diamond')
				.getOrThrow()
				.test(Item.of('minecraft:diamond'))
	)
})
```

## What it does

Parses the diamond ID and tests a diamond stack against the result. The match returns `true`.
