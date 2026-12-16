---
layout: wiki
title: "Check matching support for the planks tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in ingredient.
	const ingredient = Ingredient.of('#minecraft:planks')
	console.info('ingredient-format-tag ' + ingredient.canBeUsedForMatching())
})
```

## What it does

The ingredient for the planks tag returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
