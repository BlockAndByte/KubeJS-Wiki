---
title: Describe a recipe conversion
topic_id: core.server.recipe-summary
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-summary.example
section: Server scripts
related:
  - core.server.guide-matches-inputs
  - core.server.guide-matches-outputs
  - core.server.recipe-path
  - core.server.recipe-function
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.fromToString` contains a readable conversion summary. Splitting on ` -> ` depends on its display format.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-summary ' + recipe.fromToString.split(' -> ')[1])
})
```

## What it does

Reads the output side of the conversion summary. The glass recipe reports `[1 minecraft:glass,0.1]`.
