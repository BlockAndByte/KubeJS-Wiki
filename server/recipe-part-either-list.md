---
layout: wiki
title: "Allow conditional lists and single values"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the key result in ingredient.
	const ingredient = glass.getSchema().getKey('ingredient').component
	console.info(
		'recipe-part-either-list ' +
			(ingredient.asConditionalListOrSelf().canWriteSelf() +
				' / ' +
				ingredient.asConditionalListOrSelf().conditional())
	)
})
```

## What it does

Both the single-value flag and the conditional flag are enabled.
