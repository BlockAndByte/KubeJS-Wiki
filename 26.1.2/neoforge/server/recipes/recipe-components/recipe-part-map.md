---
title: Build a map component
topic_id: core.server.recipe-part-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-map.example
section: Server scripts
related:
  - core.server.recipe-part-conditional
  - core.server.recipe-part-list
  - core.server.recipe-part-pattern
  - core.server.recipe-part-empty
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asMap(ingredient).typeInfo().toString()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `ingredient` | Ingredient to match. |

`ingredient.asMap(ingredient)` uses the same component for both sides of a map.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-map ' + ingredient.asMap(ingredient).typeInfo().toString())
})
```

## What it does

Both map keys and values have the ingredient type.
