---
title: Enable a list condition
topic_id: core.server.recipe-part-conditional-flag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-conditional-flag.example
section: Server scripts
related:
  - core.server.recipe-part-union
  - core.server.recipe-part-self
  - core.server.recipe-part-allow-empty
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asList().asConditional().conditional()`

`ingredient.asList().asConditional()` converts an existing list component to a conditional one.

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
		'recipe-part-conditional-flag ' + ingredient.asList().asConditional().conditional()
	)
})
```

## What it does

Converting a list with `asConditional()` enables its conditional flag.
