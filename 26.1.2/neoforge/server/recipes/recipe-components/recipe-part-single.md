---
title: Allow a list or one value
topic_id: core.server.recipe-part-single
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-single.example
section: Server scripts
related:
  - core.server.recipe-part-either-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asListOrSelf().canWriteSelf()`

`ingredient.asListOrSelf()` creates a list component with single-value support.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-single ' + ingredient.asListOrSelf().canWriteSelf())
})
```

## What it does

The list-or-single component reports `true` for writing a single value directly.
