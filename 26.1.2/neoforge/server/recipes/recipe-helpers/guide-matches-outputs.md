---
title: Count recipe output fields
topic_id: core.server.guide-matches-outputs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-outputs.example
section: Server scripts
related:
  - core.server.guide-matches-inputs
  - core.server.recipe-summary
  - core.server.guide-matches-record
  - core.server.guide-matches-group
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`recipe.outputValues().length` counts output values, including experience for smelting.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Count recipe output fields (outputs) = ' + recipe.outputValues().length)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Count recipe output fields (soutputs) = ' + recipe.schema.outputCount())
})
```

## What it does

Both counts are two because the result and experience are separate output fields. Cooking glass still produces one item.
