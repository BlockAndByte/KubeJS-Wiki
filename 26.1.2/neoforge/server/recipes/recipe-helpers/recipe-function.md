---
title: Compare recipe type functions
topic_id: core.server.recipe-function
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-function.example
section: Server scripts
related:
  - core.server.recipe-changed
  - core.server.guide-matches-inputs
  - core.server.recipe-original-glass
  - core.server.recipe-summary
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.serializationTypeFunction` accesses the function used for serialization. The comparison tests object identity.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-function ' + (recipe.serializationTypeFunction === recipe.type))
})
```

## What it does

The serializer function and `recipe.type` refer to the same object for the vanilla glass recipe.
