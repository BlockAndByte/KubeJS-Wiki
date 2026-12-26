---
title: Count output fields
topic_id: core.server.recipe-schema-outputs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-outputs.example
section: Server scripts
related:
  - core.server.recipe-shape-included
  - core.server.recipe-schema-inputs
  - core.server.recipe-schema-constructors
  - core.server.recipe-schema-processors
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.schema.outputCount()`

`schema.outputCount()` counts fields with the output role, including experience in this example.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-outputs ' + recipe.schema.outputCount())
})
```

## What it does

The smelting schema counts two outputs, the result and the experience value.
