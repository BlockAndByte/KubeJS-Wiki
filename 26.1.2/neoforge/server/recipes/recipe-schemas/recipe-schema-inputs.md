---
title: Count input fields
topic_id: core.server.recipe-schema-inputs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-inputs.example
section: Server scripts
related:
  - core.server.recipe-shape-unique-ids
  - core.server.recipe-shape-included
  - core.server.recipe-schema-outputs
  - core.server.recipe-schema-constructors
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`schema.inputCount()` counts fields with the input role, including cooking time in this example.

The example takes the first match for `minecraft:glass` during `ServerEvents.recipes`. It requires that recipe to be present.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-inputs ' + recipe.schema.inputCount())
})
```

## What it does

The smelting schema counts two inputs, the ingredient and cooking time.
