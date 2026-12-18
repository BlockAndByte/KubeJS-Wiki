---
title: Choose an ID field
topic_id: core.server.recipe-shape-unique-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-unique-id.example
section: Server scripts
related:
  - core.server.recipe-shape-key-write
  - core.server.recipe-shape-key-excluded
  - core.server.recipe-shape-unique-ids
  - core.server.recipe-shape-included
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
	schema.uniqueId(result)
	console.info('recipe-shape-unique-id ' + schema.uniqueIds().get(0).name)
})
```

## What it does

The result field is now the first ID field. The example builds a local schema and leaves registered recipes unchanged.
