---
title: Build a list component
topic_id: core.server.recipe-part-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-list.example
section: Server scripts
related:
  - core.server.recipe-part-long
  - core.server.recipe-part-conditional
  - core.server.recipe-part-map
  - core.server.recipe-part-pattern
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asList().canWriteSelf()` checks whether a single value can be written without the list wrapper.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-list ' + ingredient.asList().canWriteSelf())
})
```

## What it does

The plain list component reports `false` for writing a single value directly.
