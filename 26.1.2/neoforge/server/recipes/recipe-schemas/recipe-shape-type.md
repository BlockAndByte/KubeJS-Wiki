---
title: Override a local schema type
topic_id: core.server.recipe-shape-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-type.example
section: Server scripts
related:
  - core.server.recipe-shape-unique
  - core.server.recipe-shape-override
  - core.server.recipe-shape-key-role
  - core.server.register-a-recipe-schema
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
	schema.typeOverride('minecraft:smelting')
	console.info('recipe-shape-type ' + schema.typeOverride)
})
```

## What it does

The local type override stores `minecraft:smelting`. The example builds a local schema and leaves registered recipes unchanged.
