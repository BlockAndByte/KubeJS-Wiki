---
title: Enable a single value on a list
topic_id: core.server.recipe-part-self
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-self.example
section: Server scripts
related:
  - core.server.recipe-part-conditional-flag
  - core.server.recipe-part-allow-empty
  - core.server.recipe-part-list-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asList().orSelf().canWriteSelf()`

`ingredient.asList().orSelf()` enables a single value on an existing list component.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-self ' + ingredient.asList().orSelf().canWriteSelf())
})
```

## What it does

The list’s `orSelf` variant enables writing a single value.
