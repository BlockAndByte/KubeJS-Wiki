---
layout: wiki
title: "Choose several ID fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.getSchema()
	// Load the RecipeSchema Java class.
	const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
	// Store the key result in result.
	const result = source.getKey('result')
	// Store the key result in ingredient.
	const ingredient = source.getKey('ingredient')
	// Create the schema object used below.
	const schema = new Schema(result, ingredient)
	schema.uniqueIds([result, ingredient])
	console.info('recipe-shape-unique-ids ' + schema.uniqueIds().size())
})
```

## What it does

The local schema now uses two fields to build its ID. The example builds a local schema and leaves registered recipes unchanged.
