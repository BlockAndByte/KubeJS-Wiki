---
title: Test stack sizes
topic_id: core.server.ingredient-sugar
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-sugar.example
section: Server scripts
related:
  - core.server.ingredient-sized-tag
  - core.server.ingredient-json-string
  - core.server.ingredient-format-lava-flat
  - core.server.ingredient-format-lava-nested
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in sized.
	const sized = Ingredient.of('minecraft:sugar', 3)
	console.info(
		'ingredient-sugar ' +
			(sized.test(Item.of('minecraft:sugar', 2)) +
				' ' +
				sized.test(Item.of('minecraft:sugar', 3)))
	)
})
```

## What it does

The sized ingredient rejected two sugar and accepted three.
