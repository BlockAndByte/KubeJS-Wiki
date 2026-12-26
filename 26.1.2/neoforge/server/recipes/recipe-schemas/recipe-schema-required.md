---
title: Count required arguments
topic_id: core.server.recipe-schema-required
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-required.example
section: Server scripts
related:
  - core.server.recipe-schema-constructors
  - core.server.recipe-schema-processors
  - core.server.recipe-schema-key
  - core.server.recipe-shape-unique
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.schema.minRequiredArguments()`

`schema.minRequiredArguments()` reports how many arguments the shortest call needs.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-required ' + recipe.schema.minRequiredArguments())
})
```

## What it does

The smelting schema reports a minimum of two arguments.
