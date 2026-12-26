---
title: Allow conditional lists and single values
topic_id: core.server.recipe-part-either-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-either-list.example
section: Server scripts
related:
  - core.server.recipe-part-single
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asConditionalListOrSelf().canWriteSelf()`

`ingredient.asConditionalListOrSelf().conditional()`

`ingredient.asConditionalListOrSelf()` combines conditional entries with support for a single value.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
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
