---
title: Get the recipe path
topic_id: core.server.recipe-path
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-path.example
section: Server scripts
related:
  - core.server.recipe-inputs
  - core.server.recipe-outputs
  - core.server.recipe-summary
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.path` omits the namespace and separator from the recipe ID.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-path ' + recipe.path)
})
```

## What it does

Returns `glass`, the part after the namespace in `minecraft:glass`.
