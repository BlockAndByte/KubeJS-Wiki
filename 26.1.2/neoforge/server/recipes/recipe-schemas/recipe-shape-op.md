---
title: Add a local schema setter
topic_id: core.server.recipe-shape-op
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-op.example
section: Server scripts
related:
  - core.server.recipe-shape-constructor
  - core.server.recipe-shape-two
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
	// Name, schema key, operation.
	schema.setOpFunction(
		'demoCategory',
		source.getKey('category'),
		Java.loadClass('net.minecraft.world.item.crafting.CookingBookCategory').FOOD
	)
	console.info('recipe-shape-op ' + schema.functions.containsKey('demoCategory'))
})
```

## What it does

The function map contains `demoCategory` after registration. This checks the function name only. The example builds a local schema and leaves registered recipes unchanged.
