---
title: Build a two-field schema
topic_id: core.server.recipe-shape-two
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-two.example
section: Server scripts
related:
  - core.server.recipe-shape-op
  - core.server.recipe-shape-constructor
  - core.server.recipe-shape-build-id
  - core.server.recipe-schema-optional
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.schema
	// Load the RecipeSchema Java class.
	const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
	// Store the key result in result.
	const result = source.getKey('result')
	// Store the key result in ingredient.
	const ingredient = source.getKey('ingredient')
	// Create the schema object used below.
	// Key, ingredient key.
	const schema = new Schema(result, ingredient)
	console.info('recipe-shape-two ' + (schema.inputCount() + ' / ' + schema.outputCount()))
})
```

## What it does

The new schema reports one input field and one output field. The example builds a local schema and leaves registered recipes unchanged.
