---
title: Count recipe input fields
topic_id: core.server.guide-matches-inputs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-inputs.example
section: Server scripts
related:
  - core.server.recipe-function
  - core.server.guide-matches-outputs
  - core.server.recipe-summary
  - core.server.guide-matches-record
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.inputValues().length` counts input values. Compare that with the number of input fields declared by the schema.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Count recipe input fields (inputs) = ' + recipe.inputValues().length)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Count recipe input fields (sinputs) = ' + recipe.schema.inputCount())
})
```

## What it does

Both the glass recipe and its schema report two input fields. The ingredient and cooking time each count as one field.
