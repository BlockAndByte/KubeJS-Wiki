---
title: Read an existing recipe ID
topic_id: core.server.recipe-ensure-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-ensure-id.example
section: Server scripts
related:
  - core.server.guide-matches-time
  - core.server.guide-matches-type
  - core.server.recipe-original-ingredients
  - core.server.recipe-original
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.orCreateId` returns the existing ID here. This check does not exercise generation for an unnamed recipe.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-ensure-id ' + recipe.orCreateId)
})
```

## What it does

Returns `minecraft:glass` for this existing recipe.
