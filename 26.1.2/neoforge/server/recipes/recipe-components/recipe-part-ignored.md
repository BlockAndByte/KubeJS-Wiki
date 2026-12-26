---
title: Check the ignored flag
topic_id: core.server.recipe-part-ignored
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-ignored.example
section: Server scripts
related:
  - core.server.recipe-part-pattern
  - core.server.recipe-part-empty
  - core.server.recipe-part-union
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`ingredient.ignored` reads the ignore flag on the component.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-ignored ' + ingredient.ignored)
})
```

## What it does

The ingredient component reports that it is not ignored.
