---
title: Build a conditional list
topic_id: core.server.recipe-part-conditional
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-conditional.example
section: Server scripts
related:
  - core.server.recipe-part-int
  - core.server.recipe-part-long
  - core.server.recipe-part-list
  - core.server.recipe-part-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asConditionalList()` creates a conditional list directly.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-conditional ' + ingredient.asConditionalList().conditional())
})
```

## What it does

The list reports that conditional entries are enabled.
